import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_CONSUMERS,
  INITIAL_PRODUCERS,
  INITIAL_RECYCLERS,
  INITIAL_COLLECTION_POINTS,
  INITIAL_DEVICES,
  generateInitialChain
} from '../utils/seedData';
import { computeBlockHash, validateChain } from '../utils/crypto';
import { calculateIncentive } from '../utils/incentive';

const AppContext = createContext(null);

export const ROLES = [
  { id: 'Consumer', label: 'Consumer', icon: 'User', desc: 'Register devices, track tokens & redeem rewards' },
  { id: 'Collector', label: 'Collector', icon: 'Truck', desc: 'Scan pickups, confirm custody & view GPS routes' },
  { id: 'Recycler', label: 'Recycler', icon: 'Recycle', desc: 'Process batches, weigh metals & certify hazards' },
  { id: 'Producer', label: 'Producer (EPR)', icon: 'ShieldCheck', desc: 'Track brand recycling targets & compliance audits' },
  { id: 'Municipality', label: 'Municipality/Regulator', icon: 'Building2', desc: 'Bengaluru city e-waste map, diversion & hubs' }
];

const STORAGE_KEYS = {
  CHAIN: 'ecochain_blocks_v1',
  DEVICES: 'ecochain_devices_v1',
  CONSUMERS: 'ecochain_consumers_v1',
  PRODUCERS: 'ecochain_producers_v1',
  THEME: 'ecochain_theme_v1',
  ROLE: 'ecochain_role_v1',
  ACTIVE_USER_ID: 'ecochain_active_user_v1',
  TRANSACTIONS: 'ecochain_transactions_v1'
};

export function AppProvider({ children }) {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  });

  // Current active role
  const [role, setRole] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ROLE) || 'Consumer';
  });

  // Active consumer profile
  const [activeUserId, setActiveUserId] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_USER_ID) || 'usr-01';
  });

  // Blockchain state
  const [chain, setChain] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CHAIN);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not load stored chain, re-seeding", e);
    }
    const fresh = generateInitialChain();
    localStorage.setItem(STORAGE_KEYS.CHAIN, JSON.stringify(fresh));
    return fresh;
  });

  // Devices state
  const [devices, setDevices] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.DEVICES);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not load stored devices, re-seeding", e);
    }
    localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(INITIAL_DEVICES));
    return INITIAL_DEVICES;
  });

  // Consumers state
  const [consumers, setConsumers] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CONSUMERS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_CONSUMERS;
  });

  // Producers state
  const [producers, setProducers] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PRODUCERS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_PRODUCERS;
  });

  // Recyclers & Collection Points (static / seed)
  const [recyclers] = useState(INITIAL_RECYCLERS);
  const [collectionPoints] = useState(INITIAL_COLLECTION_POINTS);

  // User wallet transactions
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      { id: "tx-1", type: "EARNED", amount: 24.7, title: "Recycling Reward – DEV-8801-XQ", date: "2026-08-18", status: "Confirmed" },
      { id: "tx-2", type: "EARNED", amount: 15.0, title: "Streak Bonus (4 drop-offs)", date: "2026-08-18", status: "Confirmed" },
      { id: "tx-3", type: "REDEEMED", amount: -180, title: "Grow-Trees Mangrove Sapling", date: "2026-09-02", status: "Completed" },
      { id: "tx-4", type: "EARNED", amount: 35.0, title: "Timeliness Bonus – Formal Deposit", date: "2026-09-20", status: "Confirmed" }
    ];
  });

  // Toasts queue
  const [toasts, setToasts] = useState([]);

  // Sync theme with document class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Persist states
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHAIN, JSON.stringify(chain));
  }, [chain]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONSUMERS, JSON.stringify(consumers));
  }, [consumers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCERS, JSON.stringify(producers));
  }, [producers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addToast = (toast) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    const newToast = { id, timestamp: new Date(), ...toast };
    setToasts(prev => [newToast, ...prev].slice(0, 5));
    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Internal helper to mine and append block
  const appendBlock = (deviceId, eventType, actor, location, data) => {
    const prevBlock = chain[chain.length - 1];
    const newBlock = {
      index: chain.length,
      timestamp: new Date().toISOString(),
      deviceId,
      eventType,
      actor,
      location,
      data,
      prevHash: prevBlock ? prevBlock.hash : "0x0000000000000000000000000000000000000000000000000000000000000000"
    };
    newBlock.hash = computeBlockHash(newBlock);

    const updatedChain = [...chain, newBlock];
    setChain(updatedChain);

    addToast({
      title: `Block #${newBlock.index} Mined ✓`,
      message: `${eventType} recorded for ${deviceId}`,
      hash: newBlock.hash,
      type: 'blockchain'
    });

    return newBlock;
  };

  // Register a new device by consumer
  const registerNewDevice = (deviceData) => {
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const prefix = (deviceData.type || "SP").slice(0, 2).toUpperCase();
    const newId = `DEV-${randomHex}-${prefix}`;

    const incentive = calculateIncentive({
      deviceType: deviceData.type,
      weightKg: deviceData.weightKg,
      condition: deviceData.condition,
      hazardFactor: deviceData.hazardFactor,
      isWithin6Months: true,
      isFormalChannel: true,
      streakCount: activeConsumer?.streak || 3
    });

    const newDevice = {
      id: newId,
      type: deviceData.type,
      brand: deviceData.brand,
      model: deviceData.model,
      serialNumber: deviceData.serialNumber || `SN-${deviceData.brand.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      weightKg: parseFloat(deviceData.weightKg),
      condition: deviceData.condition,
      hazardRating: parseFloat(deviceData.hazardFactor) || 1.25,
      state: "Registered",
      owner: activeConsumer.name,
      ownerId: activeConsumer.id,
      collector: null,
      collectorHub: deviceData.collectorHub || "Indiranagar Circular Green Hub",
      recycler: null,
      regDate: new Date().toISOString(),
      pickupDate: null,
      recycleDate: null,
      tokensRewarded: incentive.totalReward
    };

    // Mine block
    appendBlock(
      newId,
      "DEVICE_REGISTERED",
      activeConsumer.name,
      newDevice.collectorHub,
      {
        brand: newDevice.brand,
        model: newDevice.model,
        category: newDevice.type,
        weightKg: newDevice.weightKg,
        condition: newDevice.condition,
        hazardRating: newDevice.hazardRating,
        serialNumber: newDevice.serialNumber,
        estimatedReward: incentive.totalReward
      }
    );

    setDevices(prev => [newDevice, ...prev]);
    return newDevice;
  };

  // Confirm collection by collector
  const confirmCollection = (deviceId, collectorName = "Suresh Gowda (Collector #401)", hub = "Indiranagar Circular Green Hub") => {
    const dev = devices.find(d => d.id === deviceId);
    if (!dev) return false;

    appendBlock(
      deviceId,
      "COLLECTION_CONFIRMED",
      collectorName,
      hub,
      {
        custodyTransferred: true,
        verificationMethod: "QR_OPTICAL_SCAN",
        collectorLocationGps: "12.9784° N, 77.6408° E",
        transitTimestamp: new Date().toISOString()
      }
    );

    setDevices(prev =>
      prev.map(d =>
        d.id === deviceId
          ? { ...d, state: "Collected", collector: collectorName, collectorHub: hub, pickupDate: new Date().toISOString() }
          : d
      )
    );

    return true;
  };

  // Recycler stage advancement
  const updateDeviceStage = (deviceId, newStage, stageData = {}) => {
    const dev = devices.find(d => d.id === deviceId);
    if (!dev) return false;

    const recyclerName = stageData.recycler || dev.recycler || "GreenLoop Recyclers";

    if (newStage === "Received") {
      appendBlock(
        deviceId,
        "RECYCLER_RECEIVED",
        recyclerName,
        "Inbound Certified Facility Gate",
        {
          grossWeightVerifiedKg: dev.weightKg,
          tamperSealIntact: true,
          inboundBatchId: stageData.batchId || `BATCH-${deviceId.slice(4, 8)}`
        }
      );
      setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, state: "Received", recycler: recyclerName } : d));
    } else if (newStage === "Dismantled") {
      appendBlock(
        deviceId,
        "DISMANTLED_SORTED",
        recyclerName,
        "Clean Dismantling Floor C-3",
        {
          fractionsSegregated: stageData.fractions || ["Circuit Boards", "Battery Pack", "Ferrous Enclosure"],
          standardsCompliance: "IEC-62321 Certified Dismantling"
        }
      );
      setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, state: "Dismantled" } : d));
    } else if (newStage === "MaterialRecovered") {
      appendBlock(
        deviceId,
        "MATERIAL_RECOVERED",
        recyclerName,
        "Hydrometallurgy Precious Recovery Lab",
        {
          recoveredMaterials: stageData.materials || { copperGrams: 90.0, aluminiumGrams: 200.0, goldGrams: 0.04 },
          purityAssayHash: `0x7b3${deviceId.slice(4)}ee881`
        }
      );
      setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, state: "MaterialRecovered", recoveredMaterials: stageData.materials } : d));
    } else if (newStage === "HazardousCertified") {
      // 1. Hazardous certified block
      const certId = stageData.certificateId || `CERT-EWR-${Math.floor(1000 + Math.random() * 9000)}`;
      appendBlock(
        deviceId,
        "HAZARDOUS_DISPOSAL_CERTIFIED",
        recyclerName,
        "Toxic Vitrification & Neutralization Facility",
        {
          certificateId: certId,
          complianceRule: "CPCB Hazardous Waste Rules 2026",
          heavyMetalsIsolated: true
        }
      );

      // 2. Automated Smart Contract Incentive Disbursal
      const consumerTokens = Math.round(dev.tokensRewarded * 0.6);
      const collectorTokens = Math.round(dev.tokensRewarded * 0.3);
      const communityTokens = Math.round(dev.tokensRewarded - consumerTokens - collectorTokens);

      appendBlock(
        deviceId,
        "INCENTIVE_DISBURSED",
        "EcoChain Autonomous Escrow",
        "On-Chain Smart Contract",
        {
          totalTokens: dev.tokensRewarded,
          consumerPayout: { recipient: dev.owner, amount: consumerTokens },
          collectorPayout: { recipient: dev.collector || "Collector Pool", amount: collectorTokens },
          communityFundShare: { amount: communityTokens },
          eprCreditAllocatedKg: dev.weightKg,
          producerCredited: dev.brand
        }
      );

      // 3. Update device
      setDevices(prev =>
        prev.map(d =>
          d.id === deviceId
            ? {
                ...d,
                state: "HazardousCertified",
                certificateId: certId,
                recycleDate: new Date().toISOString()
              }
            : d
        )
      );

      // 4. Update Producer EPR Recycled Amount
      setProducers(prev =>
        prev.map(p => {
          if (p.brand === dev.brand) {
            const updatedRecycled = p.recycledKg + dev.weightKg;
            return {
              ...p,
              recycledKg: Math.round(updatedRecycled * 10) / 10,
              status: updatedRecycled >= p.targetKg ? "Compliant" : p.status
            };
          }
          return p;
        })
      );

      // 5. Update consumer tokens
      setConsumers(prev =>
        prev.map(c =>
          c.id === dev.ownerId
            ? { ...c, tokens: c.tokens + consumerTokens, streak: c.streak + 1 }
            : c
        )
      );

      // 6. Record transaction if active user was owner
      if (dev.ownerId === activeUserId) {
        setTransactions(prev => [
          {
            id: `tx-${Date.now()}`,
            type: "EARNED",
            amount: consumerTokens,
            title: `Recycling Payout – ${dev.id} (${dev.model})`,
            date: new Date().toISOString().split('T')[0],
            status: "Confirmed"
          },
          ...prev
        ]);
      }
    }

    return true;
  };

  // Redeem reward store item
  const redeemReward = (item) => {
    const consumer = consumers.find(c => c.id === activeUserId);
    if (!consumer || consumer.tokens < item.costTokens) {
      addToast({
        title: "Insufficient Tokens",
        message: `You need ${item.costTokens} EcoTokens to redeem this reward.`,
        type: "error"
      });
      return false;
    }

    // Deduct tokens
    setConsumers(prev =>
      prev.map(c =>
        c.id === activeUserId
          ? { ...c, tokens: c.tokens - item.costTokens }
          : c
      )
    );

    // Record wallet tx
    setTransactions(prev => [
      {
        id: `tx-redeem-${Date.now()}`,
        type: "REDEEMED",
        amount: -item.costTokens,
        title: item.title,
        date: new Date().toISOString().split('T')[0],
        status: "Completed",
        code: `ECO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      },
      ...prev
    ]);

    addToast({
      title: "Reward Redeemed! 🎉",
      message: `Voucher generated for ${item.title}. Check your transactions.`,
      type: "success"
    });

    return true;
  };

  // Simulate tamper on a specific block
  const simulateTamper = (blockIndex = 2) => {
    if (!chain[blockIndex]) return;

    const tamperedChain = chain.map((block, i) => {
      if (i === blockIndex) {
        return {
          ...block,
          data: {
            ...block.data,
            TAMPERED_FRAUD_MODIFICATION: "Illegal weight alteration +500kg for fake EPR credit!",
            grossWeightVerifiedKg: 9999.0
          }
          // Intentionally do NOT update block.hash or subsequent prevHash to demonstrate failure
        };
      }
      return block;
    });

    setChain(tamperedChain);

    addToast({
      title: `Block #${blockIndex} Corrupted! ⚠️`,
      message: "Data payload altered without consensus. Chain validation will now fail.",
      type: "warning"
    });
  };

  // Reset demo data to fresh seed state
  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.CHAIN);
    localStorage.removeItem(STORAGE_KEYS.DEVICES);
    localStorage.removeItem(STORAGE_KEYS.CONSUMERS);
    localStorage.removeItem(STORAGE_KEYS.PRODUCERS);
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);

    const freshChain = generateInitialChain();
    setChain(freshChain);
    setDevices(INITIAL_DEVICES);
    setConsumers(INITIAL_CONSUMERS);
    setProducers(INITIAL_PRODUCERS);
    setTransactions([
      { id: "tx-1", type: "EARNED", amount: 24.7, title: "Recycling Reward – DEV-8801-XQ", date: "2026-08-18", status: "Confirmed" },
      { id: "tx-2", type: "EARNED", amount: 15.0, title: "Streak Bonus (4 drop-offs)", date: "2026-08-18", status: "Confirmed" },
      { id: "tx-3", type: "REDEEMED", amount: -180, title: "Grow-Trees Mangrove Sapling", date: "2026-09-02", status: "Completed" },
      { id: "tx-4", type: "EARNED", amount: 35.0, title: "Timeliness Bonus – Formal Deposit", date: "2026-09-20", status: "Confirmed" }
    ]);

    addToast({
      title: "Demo Data Reset",
      message: "All devices, pristine blockchain, and Bengaluru hubs restored.",
      type: "info"
    });
  };

  const activeConsumer = consumers.find(c => c.id === activeUserId) || consumers[0];

  const validationResult = validateChain(chain);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        role,
        setRole,
        activeUserId,
        setActiveUserId,
        activeConsumer,
        chain,
        devices,
        consumers,
        producers,
        recyclers,
        collectionPoints,
        transactions,
        toasts,
        addToast,
        removeToast,
        registerNewDevice,
        confirmCollection,
        updateDeviceStage,
        redeemReward,
        simulateTamper,
        resetDemoData,
        validationResult
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
