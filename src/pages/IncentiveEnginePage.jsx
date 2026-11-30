import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calculator,
  Coins,
  ShieldCheck,
  Zap,
  TrendingUp,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  DEVICE_CATEGORIES,
  CONDITION_FACTORS,
  calculateIncentive
} from '../utils/incentive';

export default function IncentiveEnginePage() {
  const { addToast } = useApp();

  // Interactive slider & input state
  const [deviceType, setDeviceType] = useState('Smartphone');
  const [weightKg, setWeightKg] = useState(0.18);
  const [condition, setCondition] = useState('working');
  const [hazardFactor, setHazardFactor] = useState(1.25);
  const [isWithin6Months, setIsWithin6Months] = useState(true);
  const [isFormalChannel, setIsFormalChannel] = useState(true);
  const [streakCount, setStreakCount] = useState(4);

  // Simulated smart contract execution panel
  const [executionLog, setExecutionLog] = useState(null);

  const handleDeviceChange = (newType) => {
    setDeviceType(newType);
    const cat = DEVICE_CATEGORIES[newType];
    if (cat) {
      setWeightKg(cat.defaultWeightKg);
      setHazardFactor(cat.defaultHazard);
    }
  };

  const result = calculateIncentive({
    deviceType,
    weightKg,
    condition,
    hazardFactor,
    isWithin6Months,
    isFormalChannel,
    streakCount
  });

  // Recharts live split data
  const splitChartData = [
    { name: 'Consumer (60%)', value: result.splits.consumer, color: '#10b981' },
    { name: 'Collector (30%)', value: result.splits.collector, color: '#3b82f6' },
    { name: 'Green Fund (10%)', value: result.splits.communityFund, color: '#f59e0b' }
  ];

  // Recharts breakdown factor progression
  const breakdownFactors = [
    { name: 'Base Value', amount: result.baseValue },
    { name: 'After Condition', amount: Math.round(result.baseValue * result.conditionFactor * 100) / 100 },
    { name: 'After Hazard', amount: Math.round(result.baseValue * result.conditionFactor * result.hazardFactor * 100) / 100 },
    { name: 'Formal Channel (1.5x)', amount: Math.round(result.baseValue * result.conditionFactor * result.hazardFactor * result.timelinessBonus * result.formalMultiplier * 100) / 100 },
    { name: 'Total + Streak', amount: result.totalReward }
  ];

  const handleSimulateContract = () => {
    const gasUsed = 64280;
    const txHash = `0x9e1a${Math.floor(10000000 + Math.random() * 90000000)}b4c10`;

    setExecutionLog({
      txHash,
      status: 'SUCCESS (Block Confirmed)',
      gasUsed: `${gasUsed} gas (~$0.0018 on Polygon)`,
      method: 'EwasteTracker.sol :: finalizeDeviceProcessing()',
      consumerPayout: `${result.splits.consumer} ECTK`,
      collectorPayout: `${result.splits.collector} ECTK`,
      communityPayout: `${result.splits.communityFund} ECTK`,
      formalMultiplierVerified: result.isFormalChannel ? '1.5x Active' : '0.0x INFORMAL REJECTED',
      timestamp: new Date().toISOString()
    });

    addToast({
      title: "Smart Contract Executed ✓",
      message: `Autonomous distribution: ${result.totalReward} EcoTokens split 60/30/10`,
      hash: txHash,
      type: "blockchain"
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner: Formula & Vision */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-900 via-tealbrand-950 to-slate-950 text-white shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
            Algorithmic Value Architecture
          </span>
          <span className="text-xs text-emerald-200">
            • Solves the Informal Economics Gap
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          The EcoChain Dynamic Incentive Engine
        </h1>

        <p className="text-xs sm:text-sm text-emerald-100 max-w-3xl leading-relaxed">
          Why do citizens sell to hazardous informal scrap yards? <strong>Because informal dealers pay immediate cash.</strong>
          EcoChain's transparent dynamic incentive formula matches and exceeds informal rates by pricing in refurbish potential,
          toxic risk neutralization, and certified formal recycling bonuses.
        </p>

        {/* Dynamic Formula Display */}
        <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/30 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto">
          <code>
            Reward = BaseValue(deviceType, weight) × ConditionFactor × HazardFactor × TimelinessBonus × FormalChannelMultiplier + StreakBonus
          </code>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Cols: Sliders & Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-500" />
              <span>Interactive Parameter Tuning</span>
            </h3>

            {/* 1. Device Category */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">1. Device Category</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                  {DEVICE_CATEGORIES[deviceType]?.baseRatePerKg} ECTK / kg base rate
                </span>
              </div>
              <select
                value={deviceType}
                onChange={(e) => handleDeviceChange(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {Object.keys(DEVICE_CATEGORIES).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {DEVICE_CATEGORIES[deviceType]?.description}
              </p>
            </div>

            {/* 2. Weight Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">2. Physical Weight (kg)</span>
                <span className="text-slate-900 dark:text-white font-mono text-sm font-bold">{weightKg} kg</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="25"
                step="0.05"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0.05 kg (Micro-gadget)</span>
                <span>10 kg (Large Appliance)</span>
                <span>25 kg (CRT/Server)</span>
              </div>
            </div>

            {/* 3. Condition Factor */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">3. Physical Condition</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  {result.conditionFactor}x Factor
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(CONDITION_FACTORS).map(([key, val]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCondition(key)}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      condition === key
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100 font-bold shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="text-xs capitalize">{key}</div>
                    <div className="text-[11px] font-mono mt-0.5">{val.factor}x</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Hazard Factor Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">4. Toxicity & Hazard Factor (1.00 – 1.50)</span>
                <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">
                  {hazardFactor.toFixed(2)}x Neutralization Bonus
                </span>
              </div>
              <input
                type="range"
                min="1.0"
                max="1.5"
                step="0.05"
                value={hazardFactor}
                onChange={(e) => setHazardFactor(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1.0x (Standard Plastic/Steel)</span>
                <span>1.25x (Li-ion Pouch)</span>
                <span>1.50x (Lead CRT / Cadmium)</span>
              </div>
            </div>

            {/* 5. Timeliness & Formal Channel Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Timeliness */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Timeliness Window</span>
                  <span className="font-mono text-xs font-bold text-emerald-600">
                    {isWithin6Months ? '+10% Bonus' : 'Standard'}
                  </span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={isWithin6Months}
                    onChange={(e) => setIsWithin6Months(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 accent-emerald-600"
                  />
                  <span>Deposited within 6-month EPR period</span>
                </label>
              </div>

              {/* Formal Channel Multiplier */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Channel Mode</span>
                  <span className={`font-mono text-xs font-bold ${isFormalChannel ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {isFormalChannel ? '1.5x Multiplier' : '0x (Disallowed)'}
                  </span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={isFormalChannel}
                    onChange={(e) => setIsFormalChannel(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 accent-emerald-600"
                  />
                  <span>Formal Certified Reverse Route</span>
                </label>
              </div>
            </div>

            {/* 6. Streak Bonus Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">6. Citizen Loyalty Streak</span>
                <span className="font-mono text-emerald-600 font-bold">
                  🔥 {streakCount} deposits (+{result.streakBonus} ECTK)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={streakCount}
                onChange={(e) => setStreakCount(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Live Result & Multi-Party Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          {/* Total Output Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-white shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-emerald-400">
                Calculated Total Reward
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight flex items-baseline gap-2">
                <span>{result.totalReward}</span>
                <span className="text-base font-bold text-amber-400">EcoTokens</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                ≈ ₹{(result.totalReward * 2.2).toFixed(1)} INR equivalent value in green vouchers.
              </p>
            </div>

            {/* Multi-party 60 / 30 / 10 Stakeholder Split */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                Automated Smart Contract Distribution:
              </span>

              <div className="space-y-2">
                {/* Consumer Share */}
                <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-emerald-300">Consumer Payout (60%)</span>
                    <p className="text-[10px] text-slate-400">Direct wallet deposit on hazardous cert</p>
                  </div>
                  <span className="font-mono font-bold text-base text-emerald-400">
                    +{result.splits.consumer} ECTK
                  </span>
                </div>

                {/* Collector Share */}
                <div className="p-3 rounded-2xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-blue-300">Collector Margin (30%)</span>
                    <p className="text-[10px] text-slate-400">Incentivizes doorstep & hub logistics</p>
                  </div>
                  <span className="font-mono font-bold text-base text-blue-400">
                    +{result.splits.collector} ECTK
                  </span>
                </div>

                {/* Community Fund */}
                <div className="p-3 rounded-2xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-amber-300">Community Green Fund (10%)</span>
                    <p className="text-[10px] text-slate-400">Urban forestry & e-waste education</p>
                  </div>
                  <span className="font-mono font-bold text-base text-amber-400">
                    +{result.splits.communityFund} ECTK
                  </span>
                </div>
              </div>
            </div>

            {/* Split Pie Chart */}
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={splitChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {splitChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '11px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <button
              onClick={handleSimulateContract}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-tealbrand-600 hover:from-emerald-500 hover:to-tealbrand-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              <Cpu className="w-4 h-4" />
              <span>Simulate Smart Contract Execution</span>
            </button>
          </div>

          {/* Simulated Contract Execution Trace */}
          {executionLog && (
            <div className="p-5 rounded-3xl bg-slate-950 border border-emerald-500/40 text-emerald-400 font-mono text-[11px] space-y-2 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-white font-bold">
                <span>EVM EXECUTION TRACE</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                  200 OK
                </span>
              </div>
              <div>TxHash: {executionLog.txHash}</div>
              <div>Method: {executionLog.method}</div>
              <div>Gas: {executionLog.gasUsed}</div>
              <div>Channel: {executionLog.formalMultiplierVerified}</div>
              <div className="pt-1 text-slate-300">
                Disbursed: [Consumer: {executionLog.consumerPayout}] | [Collector: {executionLog.collectorPayout}] | [Fund: {executionLog.communityPayout}]
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Factor Breakdown Live Bar Chart */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Factor Impact Progression</h3>
          <p className="text-xs text-slate-500">
            How each multiplier builds from raw base scrap value to the final formal EcoChain token payout.
          </p>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={breakdownFactors} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="amount" name="Token Value" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
