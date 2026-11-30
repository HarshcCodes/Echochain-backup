# EcoChain Smart Contract Architecture (`EwasteTracker.sol`)

## Overview
`EwasteTracker.sol` is a Solidity smart contract engineered for public or consortium EVM blockchains (such as **Polygon PoS**, **Arbitrum One**, or an enterprise Ethereum private subnet like Hyperledger Besu).

It addresses the fundamental flaws of legacy reverse-logistics frameworks:
1. **Lack of verifiable provenance:** Devices are registered with unique cryptographic identifiers, timestamps, and metadata SHA-256 hashes.
2. **Double-counting & fraudulent EPR claims:** Extended Producer Responsibility (EPR) credits are strictly calculated upon on-chain verification of the final hazardous waste neutralization stage (`HazardousCertified`).
3. **Delayed and opaque compensation:** The contract automatically calculates dynamic payouts and disburses tokens to all ecosystem stakeholders via a hardcoded formula without intermediary leakage.

---

## Technical Specifications
- **Solidity Version:** `^0.8.20`
- **Recommended Chain:** Polygon PoS (low transaction fees < $0.005, sub-2s block time, high throughput)
- **Token Standard:** Compatible with ERC-20 (`EcoToken` / `ECTK`)
- **Storage Optimization:** Sequential `DeviceState` enum bit-packing and off-chain data hash pointers (`bytes32 dataHash`).

---

## State Transition Rules
```
[Consumer] RegisterDevice()
         │
         ▼
[Collector] ConfirmCollection()
         │
         ▼
[Recycler] UpdateRecyclingStage(Received)
         │
         ▼
[Recycler] UpdateRecyclingStage(Dismantled)
         │
         ▼
[Recycler] UpdateRecyclingStage(MaterialRecovered)
         │
         ▼
[Recycler] UpdateRecyclingStage(HazardousCertified) ───► Auto-disburse EcoTokens:
                                                        - 60% Consumer
                                                        - 30% Collector
                                                        - 10% Community Green Fund
                                                        & Credit Producer EPR
```

---

## Incentive Engine Formula
```
Reward (ECTK) = BaseValue(deviceType, weight)
                × ConditionFactor (Working 1.0, Repairable 0.8, Scrap 0.5)
                × HazardFactor (Safe neutralization bonus: 1.0 - 1.5)
                × TimelinessBonus (1.10 if deposited within 180 days)
                × FormalChannelMultiplier (1.5 for formal, 0 for informal)
                + StreakBonus
```

---

## Deployment Instructions (Hardhat / Foundry)
```bash
# Polygon Mainnet / Amoy Testnet
npx hardhat run scripts/deploy.js --network amoy
```
