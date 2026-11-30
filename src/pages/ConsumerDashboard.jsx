import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import {
  Coins,
  QrCode,
  PlusCircle,
  Truck,
  MapPin,
  Trees,
  TrainFront,
  ShoppingBag,
  Tag,
  Sun,
  History,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  Printer,
  X,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { DEVICE_CATEGORIES, CONDITION_FACTORS, calculateIncentive } from '../utils/incentive';
import { REWARD_STORE_ITEMS } from '../utils/seedData';
import { Link } from 'react-router-dom';

export default function ConsumerDashboard() {
  const {
    activeConsumer,
    consumers,
    setActiveUserId,
    devices,
    registerNewDevice,
    collectionPoints,
    transactions,
    redeemReward,
    addToast
  } = useApp();

  // Active view tab
  const [activeTab, setActiveTab] = useState('devices'); // 'devices' | 'wallet' | 'dropoff'

  // Device registration state
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [registeredSuccessDevice, setRegisteredSuccessDevice] = useState(null);

  // Form states
  const [devType, setDevType] = useState('Smartphone');
  const [brand, setBrand] = useState('Apex Dynamics');
  const [model, setModel] = useState('');
  const [ageYears, setAgeYears] = useState('2');
  const [weightKg, setWeightKg] = useState('0.18');
  const [condition, setCondition] = useState('working');
  const [selectedHub, setSelectedHub] = useState('Indiranagar Circular Green Hub');

  // Pickup request state
  const [pickupRequested, setPickupRequested] = useState(false);
  const [pickupForm, setPickupForm] = useState({
    address: 'Flat 402, Green Glen Layout, Indiranagar, Bengaluru',
    date: '2026-10-28',
    slot: 'Morning (09:00 AM - 12:00 PM)',
    phone: activeConsumer?.phone || '+91 98450 11201'
  });

  // Calculate live dynamic incentive estimate
  const liveEstimate = calculateIncentive({
    deviceType: devType,
    weightKg: parseFloat(weightKg) || 0.18,
    condition,
    hazardFactor: DEVICE_CATEGORIES[devType]?.defaultHazard || 1.25,
    isWithin6Months: true,
    isFormalChannel: true,
    streakCount: activeConsumer?.streak || 3
  });

  const handleDeviceTypeChange = (newType) => {
    setDevType(newType);
    const cat = DEVICE_CATEGORIES[newType];
    if (cat) {
      setWeightKg(cat.defaultWeightKg.toString());
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const created = registerNewDevice({
      type: devType,
      brand,
      model: model || `${brand} ${devType} Pro`,
      weightKg: parseFloat(weightKg),
      condition,
      collectorHub: selectedHub,
      hazardFactor: DEVICE_CATEGORIES[devType]?.defaultHazard || 1.25
    });

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    setRegisteredSuccessDevice(created);
    setShowRegisterModal(false);
    setModel('');
  };

  const handleRedeem = (item) => {
    const success = redeemReward(item);
    if (success) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  // Filter devices belonging to the active consumer
  const myDevices = devices.filter(d => d.ownerId === activeConsumer?.id || d.owner === activeConsumer?.name);

  const getRewardIcon = (iconName) => {
    switch (iconName) {
      case 'TrainFront': return <TrainFront className="w-5 h-5 text-indigo-500" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-amber-500" />;
      case 'Trees': return <Trees className="w-5 h-5 text-emerald-500" />;
      case 'Tag': return <Tag className="w-5 h-5 text-teal-500" />;
      case 'Sun': return <Sun className="w-5 h-5 text-amber-500" />;
      default: return <Coins className="w-5 h-5 text-amber-500" />;
    }
  };

  const getStateBadge = (state) => {
    switch (state) {
      case 'Registered':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-300">Registered</span>;
      case 'Collected':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300">Collected (In Transit)</span>;
      case 'Received':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300">At Recycler Gate</span>;
      case 'Dismantled':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300">Dismantled</span>;
      case 'MaterialRecovered':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-300">Materials Recovered</span>;
      case 'HazardousCertified':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300">Certified & Paid ✓</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800">{state}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner: Profile switcher & Overview */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-800 via-tealbrand-800 to-emerald-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">
                Consumer Portal
              </span>
              <span className="text-xs text-emerald-200">
                • {activeConsumer?.area}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {activeConsumer?.name}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl leading-relaxed">
              Register obsolete electronics, trace them through certified formal recyclers, and redeem verified EcoTokens for green mobility and products.
            </p>
          </div>

          {/* Quick Consumer Profile Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 flex items-center gap-4">
              <div>
                <div className="text-[11px] text-emerald-200 font-medium">EcoToken Wallet</div>
                <div className="text-2xl font-black flex items-center gap-1.5 text-amber-300">
                  <Coins className="w-6 h-6 text-amber-400" />
                  <span>{activeConsumer?.tokens?.toLocaleString()}</span>
                  <span className="text-xs font-mono font-bold">ECTK</span>
                </div>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div>
                <div className="text-[11px] text-emerald-200 font-medium">Deposit Streak</div>
                <div className="text-lg font-bold text-emerald-300 flex items-center gap-1">
                  <span>🔥 {activeConsumer?.streak} batches</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-emerald-200">Simulate Another Consumer:</label>
              <select
                value={activeConsumer?.id}
                onChange={(e) => setActiveUserId(e.target.value)}
                className="bg-emerald-950/80 border border-emerald-400/40 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                {consumers.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.tokens} ECTK)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('devices')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'devices'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            My Devices ({myDevices.length})
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'wallet'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>Wallet & Reward Store</span>
          </button>
          <button
            onClick={() => setActiveTab('dropoff')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'dropoff'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Drop-off Hubs & Pickup</span>
          </button>
        </div>

        <button
          onClick={() => setShowRegisterModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Register New E-Waste Device</span>
        </button>
      </div>

      {/* TAB 1: MY DEVICES */}
      {activeTab === 'devices' && (
        <div className="space-y-6">
          {myDevices.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600">
                <QrCode className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No devices registered under this profile yet</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Register an obsolete smartphone, laptop, or home appliance to start tracking its reverse logistics journey.
              </p>
              <button
                onClick={() => setShowRegisterModal(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-md"
              >
                Register Your First Device
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myDevices.map((dev) => (
                <div
                  key={dev.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {dev.id}
                        </span>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white mt-0.5">
                          {dev.brand} {dev.model}
                        </h3>
                        <p className="text-xs text-slate-500">{dev.type} • {dev.weightKg} kg</p>
                      </div>
                      <div className="flex-shrink-0">
                        {getStateBadge(dev.state)}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Condition:</span>
                        <span className="font-medium capitalize text-slate-700 dark:text-slate-300">{dev.condition}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Hazard Rating:</span>
                        <span className="font-medium text-amber-600 dark:text-amber-400">{dev.hazardRating}x safe isolation</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Assigned Hub:</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[150px]">{dev.collectorHub}</span>
                      </div>
                      <div className="flex justify-between font-semibold pt-1 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-slate-600 dark:text-slate-300">EcoToken Payout:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono">+{dev.tokensRewarded} ECTK</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setRegisteredSuccessDevice(dev)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>View QR Badge</span>
                    </button>
                    <Link
                      to={`/explorer?q=${dev.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Ledger Timeline</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WALLET & REWARDS */}
      {activeTab === 'wallet' && (
        <div className="space-y-8">
          {/* Rewards store */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">EcoRewards Store</h2>
                <p className="text-xs text-slate-500">
                  Redeem earned EcoTokens for public transit vouchers, refurbished electronics discounts, or verified carbon offset certificates.
                </p>
              </div>
              <div className="text-sm font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Coins className="w-4 h-4" />
                <span>Available: {activeConsumer?.tokens} ECTK</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REWARD_STORE_ITEMS.map((item) => {
                const canAfford = (activeConsumer?.tokens || 0) >= item.costTokens;
                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                          {getRewardIcon(item.icon)}
                        </div>
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                          {item.discountVal}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">{item.provider}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-1 font-mono font-bold text-amber-600 dark:text-amber-400 text-sm">
                        <Coins className="w-4 h-4" />
                        <span>{item.costTokens} ECTK</span>
                      </div>
                      <button
                        onClick={() => handleRedeem(item)}
                        disabled={!canAfford}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          canAfford
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Redeem Voucher' : 'Need More Tokens'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Transaction history */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-500" />
              <span>Token Transaction Ledger</span>
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Transaction</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Voucher / Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                        {tx.title}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-md font-semibold text-[10px] ${
                          tx.type === 'EARNED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{tx.date}</td>
                      <td className={`px-4 py-3 font-mono font-bold ${
                        tx.amount > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'
                      }`}>
                        {tx.amount > 0 ? `+${tx.amount}` : tx.amount} ECTK
                      </td>
                      <td className="px-4 py-3">
                        {tx.code ? (
                          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                            {tx.code}
                          </span>
                        ) : (
                          <span className="text-slate-400">{tx.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DROPOFF HUBS & PICKUP */}
      {activeTab === 'dropoff' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Hub list */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Authorized Bengaluru Drop-off Hubs</h2>
              <p className="text-xs text-slate-500">
                8 certified municipal reverse-logistics centers equipped with optical QR intake and weight verification.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {collectionPoints.map((hub) => (
                <div
                  key={hub.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">{hub.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{hub.address}</p>
                    </div>
                    <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  </div>

                  <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400">
                    <div><span className="text-slate-400">Hours:</span> {hub.operatingHours}</div>
                    <div><span className="text-slate-400">Supervisor:</span> {hub.collectorInCharge}</div>
                    <div><span className="text-slate-400">Capacity Load:</span> {hub.currentLoadKg} / {hub.capacityKg} kg</div>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {hub.acceptedTypes.map((t, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Doorstep pickup request form */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Request Doorstep Pickup</h3>
              </div>
              <p className="text-xs text-slate-500">
                Free municipal doorstep pickup for bulk devices, heavy appliances (CRT/TV), or certified battery packs.
              </p>

              {pickupRequested ? (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-100">Pickup Slot Confirmed!</h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">
                    Assigned to Collector #401 (Suresh Gowda) on {pickupForm.date} ({pickupForm.slot}). Have your device QR codes ready!
                  </p>
                  <button
                    onClick={() => setPickupRequested(false)}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold underline pt-2"
                  >
                    Request Another Slot
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPickupRequested(true);
                    addToast({
                      title: "Pickup Scheduled",
                      message: `Collector assigned for ${pickupForm.date}.`,
                      type: "success"
                    });
                  }}
                  className="space-y-3 text-xs"
                >
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Pickup Address</label>
                    <input
                      type="text"
                      value={pickupForm.address}
                      onChange={(e) => setPickupForm({ ...pickupForm, address: e.target.value })}
                      required
                      className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                    <input
                      type="date"
                      value={pickupForm.date}
                      onChange={(e) => setPickupForm({ ...pickupForm, date: e.target.value })}
                      required
                      className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Time Window</label>
                    <select
                      value={pickupForm.slot}
                      onChange={(e) => setPickupForm({ ...pickupForm, slot: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option>Morning (09:00 AM - 12:00 PM)</option>
                      <option>Afternoon (01:00 PM - 04:00 PM)</option>
                      <option>Evening (05:00 PM - 08:00 PM)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Contact Number</label>
                    <input
                      type="tel"
                      value={pickupForm.phone}
                      onChange={(e) => setPickupForm({ ...pickupForm, phone: e.target.value })}
                      required
                      className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-sm"
                  >
                    Confirm Doorstep Pickup
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REGISTER DEVICE MODAL */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Register E-Waste Device</h3>
                  <p className="text-xs text-slate-500">Mines an immutable registration block and mints QR badge</p>
                </div>
              </div>
              <button
                onClick={() => setShowRegisterModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Device Category</label>
                  <select
                    value={devType}
                    onChange={(e) => handleDeviceTypeChange(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100"
                  >
                    {Object.keys(DEVICE_CATEGORIES).map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Brand / OEM</label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100"
                  >
                    <option value="Apex Dynamics">Apex Dynamics (Smartphones/Tablets)</option>
                    <option value="Volterra Electronics">Volterra Electronics (Laptops/PCs)</option>
                    <option value="NexaTech Displays">NexaTech Displays (Monitors/TVs)</option>
                    <option value="Aura Energy Devices">Aura Energy (Li-ion Batteries)</option>
                    <option value="Generic Tech Brand">Other / Generic OEM</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Model Name / Number</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. Galaxy S20 / ThinkPad X1"
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    required
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Physical Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100"
                  >
                    <option value="working">Working (1.0x Full Refurbish Value)</option>
                    <option value="repairable">Repairable (0.8x Component Salvage)</option>
                    <option value="scrap">Scrap / Crushed (0.5x Raw Scrap Yield)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Target Drop Hub</label>
                  <select
                    value={selectedHub}
                    onChange={(e) => setSelectedHub(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 truncate"
                  >
                    {collectionPoints.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic Incentive Preview Card */}
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200">
                    Live Dynamic Incentive Estimation:
                  </span>
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    ~{liveEstimate.totalReward} EcoTokens
                  </span>
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300 space-y-0.5">
                  <div>• Consumer Payout (60%): <strong>{liveEstimate.splits.consumer} ECTK</strong></div>
                  <div>• Collector Payout (30%): {liveEstimate.splits.collector} ECTK | Green Fund (10%): {liveEstimate.splits.communityFund} ECTK</div>
                  <div>• Formula: {liveEstimate.formulaExplanation}</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/30"
                >
                  Generate QR Badge & Mine Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REGISTERED SUCCESS & QR CODE MODAL */}
      {registeredSuccessDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 text-center space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="text-xs uppercase font-mono font-bold text-emerald-600 dark:text-emerald-400">
                Device Passport Generated
              </span>
              <button
                onClick={() => setRegisteredSuccessDevice(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {registeredSuccessDevice.brand} {registeredSuccessDevice.model}
              </h3>
              <div className="font-mono text-sm font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-xl w-fit mx-auto border border-emerald-200 dark:border-emerald-800">
                {registeredSuccessDevice.id}
              </div>
            </div>

            {/* QR Code Container */}
            <div className="p-4 bg-white rounded-2xl shadow-inner border border-slate-200 inline-block">
              <QRCodeSVG
                value={JSON.stringify({
                  id: registeredSuccessDevice.id,
                  brand: registeredSuccessDevice.brand,
                  model: registeredSuccessDevice.model,
                  category: registeredSuccessDevice.type,
                  weightKg: registeredSuccessDevice.weightKg,
                  owner: registeredSuccessDevice.owner
                })}
                size={180}
                level="H"
                includeMargin={true}
              />
            </div>

            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Attach this QR badge to your device or present it at the <strong>{registeredSuccessDevice.collectorHub}</strong>.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-semibold"
              >
                <Printer className="w-4 h-4" />
                <span>Print QR Badge</span>
              </button>
              <Link
                to={`/explorer?q=${registeredSuccessDevice.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
              >
                <span>Verify on Ledger</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
