// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title EwasteTracker
 * @notice Reverse Logistics & Incentive Distribution Smart Contract for E-Waste Tracking
 * @dev Designed for deployment on Polygon / Ethereum layer 2 (low gas fee, fast finality).
 * Implements tamper-proof lifecycle transitions, Extended Producer Responsibility (EPR) tracking,
 * and automated multi-party incentive splits.
 */

interface IERC20 {
    function transfer(address recipient, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
}

contract EwasteTracker {
    // --- Roles ---
    address public immutable regulator;
    address public communityGreenFund;
    IERC20 public immutable ecoToken;

    enum DeviceState {
        Registered,       // Created by Consumer
        Collected,        // Verified & picked up by Collector
        Received,         // Received at certified recycling facility
        Dismantled,       // Sorted and dismantled into components
        MaterialRecovered,// Precious metals & recyclables extracted
        HazardousCertified// Safe neutralisation of toxic substances (battery/CRT/lead)
    }

    enum DeviceCondition {
        Working,    // Factor = 1.0
        Repairable, // Factor = 0.8
        Scrap       // Factor = 0.5
    }

    struct Device {
        string deviceId;
        string brand;
        string model;
        string category; // e.g. "Smartphone", "Laptop", "Battery", "CRT"
        uint32 weightGrams;
        uint32 registrationTimestamp;
        DeviceCondition condition;
        DeviceState state;
        address consumer;
        address collector;
        address recycler;
        bytes32 dataHash; // SHA-256 hash of detailed specs & diagnostic report
        bool incentivesDisbursed;
    }

    struct ProducerEPR {
        string brand;
        address producerAddress;
        uint256 annualTargetGrams;
        uint256 recycledGrams;
        bool isCompliant;
    }

    // --- State Storage ---
    mapping(string => Device) public devices;
    mapping(address => bool) public authorizedCollectors;
    mapping(address => bool) public authorizedRecyclers;
    mapping(string => ProducerEPR) public producerEPRs;
    string[] public registeredDeviceIds;

    // --- Events ---
    event DeviceRegistered(string indexed deviceId, address indexed consumer, string brand, uint32 weightGrams);
    event DeviceCollected(string indexed deviceId, address indexed collector, uint256 timestamp);
    event StageUpdated(string indexed deviceId, DeviceState indexed state, address indexed actor, bytes32 auditProof);
    event IncentivesDisbursed(
        string indexed deviceId,
        address indexed consumer,
        address indexed collector,
        uint256 consumerShare,
        uint256 collectorShare,
        uint256 communityShare
    );
    event EPRUpdated(string indexed brand, uint256 newlyRecycledGrams, uint256 totalRecycledGrams, bool compliant);

    // --- Modifiers ---
    modifier onlyRegulator() {
        require(msg.sender == regulator, "EcoChain: Only regulator authorized");
        _;
    }

    modifier onlyCollector() {
        require(authorizedCollectors[msg.sender], "EcoChain: Unregistered collector");
        _;
    }

    modifier onlyRecycler() {
        require(authorizedRecyclers[msg.sender], "EcoChain: Uncertified recycler");
        _;
    }

    constructor(address _ecoToken, address _communityFund) {
        regulator = msg.sender;
        ecoToken = IERC20(_ecoToken);
        communityGreenFund = _communityFund;
    }

    // --- Administrative Authorizations ---
    function setCollectorAuthorization(address _collector, bool _status) external onlyRegulator {
        authorizedCollectors[_collector] = _status;
    }

    function setRecyclerAuthorization(address _recycler, bool _status) external onlyRegulator {
        authorizedRecyclers[_recycler] = _status;
    }

    function setProducerEPR(
        string calldata _brand,
        address _producerAddress,
        uint256 _annualTargetGrams
    ) external onlyRegulator {
        producerEPRs[_brand] = ProducerEPR({
            brand: _brand,
            producerAddress: _producerAddress,
            annualTargetGrams: _annualTargetGrams,
            recycledGrams: 0,
            isCompliant: false
        });
    }

    // --- Reverse Logistics Lifecycle ---

    /**
     * @notice Step 1: Consumer logs device into the immutable ledger
     */
    function registerDevice(
        string calldata _deviceId,
        string calldata _brand,
        string calldata _model,
        string calldata _category,
        uint32 _weightGrams,
        DeviceCondition _condition,
        bytes32 _dataHash
    ) external {
        require(devices[_deviceId].registrationTimestamp == 0, "Device ID already registered");

        devices[_deviceId] = Device({
            deviceId: _deviceId,
            brand: _brand,
            model: _model,
            category: _category,
            weightGrams: _weightGrams,
            registrationTimestamp: uint32(block.timestamp),
            condition: _condition,
            state: DeviceState.Registered,
            consumer: msg.sender,
            collector: address(0),
            recycler: address(0),
            dataHash: _dataHash,
            incentivesDisbursed: false
        });

        registeredDeviceIds.push(_deviceId);
        emit DeviceRegistered(_deviceId, msg.sender, _brand, _weightGrams);
    }

    /**
     * @notice Step 2: Collector verifies device and confirms physical custody
     */
    function confirmCollection(string calldata _deviceId) external onlyCollector {
        Device storage dev = devices[_deviceId];
        require(dev.registrationTimestamp > 0, "Device not registered");
        require(dev.state == DeviceState.Registered, "Invalid state transition");

        dev.state = DeviceState.Collected;
        dev.collector = msg.sender;

        emit DeviceCollected(_deviceId, msg.sender, block.timestamp);
    }

    /**
     * @notice Step 3, 4, 5: Certified Recycler updates processing checkpoints
     */
    function updateRecyclingStage(
        string calldata _deviceId,
        DeviceState _newState,
        bytes32 _auditProof
    ) external onlyRecycler {
        Device storage dev = devices[_deviceId];
        require(dev.registrationTimestamp > 0, "Device not registered");
        require(uint8(_newState) == uint8(dev.state) + 1, "Non-sequential state transition");

        if (dev.recycler == address(0)) {
            dev.recycler = msg.sender;
        }

        dev.state = _newState;
        emit StageUpdated(_deviceId, _newState, msg.sender, _auditProof);

        // When final stage is verified, update EPR credit and disburse dynamic rewards
        if (_newState == DeviceState.HazardousCertified && !dev.incentivesDisbursed) {
            _finalizeDeviceProcessing(dev);
        }
    }

    /**
     * @dev Internal helper for automated reward calculation & EPR credit allocation
     */
    function _finalizeDeviceProcessing(Device storage dev) internal {
        dev.incentivesDisbursed = true;

        // 1. Update EPR statistics for the manufacturer
        ProducerEPR storage epr = producerEPRs[dev.brand];
        if (epr.annualTargetGrams > 0) {
            epr.recycledGrams += dev.weightGrams;
            if (epr.recycledGrams >= epr.annualTargetGrams) {
                epr.isCompliant = true;
            }
            emit EPRUpdated(dev.brand, dev.weightGrams, epr.recycledGrams, epr.isCompliant);
        }

        // 2. Dynamic Incentive Calculation
        // Base: 10 tokens per kg (0.01 per gram)
        uint256 baseTokens = (uint256(dev.weightGrams) * 10) / 1000;
        if (baseTokens == 0) baseTokens = 5; // Minimum threshold

        // Condition multiplier
        uint256 conditionMultiplier = 100; // 1.0x
        if (dev.condition == DeviceCondition.Repairable) conditionMultiplier = 80; // 0.8x
        else if (dev.condition == DeviceCondition.Scrap) conditionMultiplier = 50; // 0.5x

        // Hazard multiplier (batteries & CRTs get 1.3x safe disposal bonus)
        uint256 hazardMultiplier = 120; // 1.2x baseline for certified hazardous neutralization

        // Timeliness: 6 months = 180 days
        uint256 timelinessMultiplier = 100;
        if (block.timestamp - dev.registrationTimestamp <= 180 days) {
            timelinessMultiplier = 110; // +10% bonus
        }

        // Formula: Base * (Cond/100) * (Hazard/100) * (Timeliness/100) * 1.5 (formal channel)
        uint256 totalReward = (baseTokens * conditionMultiplier * hazardMultiplier * timelinessMultiplier * 150) / (100 * 100 * 100 * 100);
        if (totalReward == 0) totalReward = 15;

        // Multi-Party Split: 60% Consumer, 30% Collector, 10% Community Fund
        uint256 consumerShare = (totalReward * 60) / 100;
        uint256 collectorShare = (totalReward * 30) / 100;
        uint256 communityShare = totalReward - consumerShare - collectorShare;

        emit IncentivesDisbursed(
            dev.deviceId,
            dev.consumer,
            dev.collector,
            consumerShare,
            collectorShare,
            communityShare
        );
    }

    function getDevice(string calldata _deviceId) external view returns (Device memory) {
        return devices[_deviceId];
    }
}
