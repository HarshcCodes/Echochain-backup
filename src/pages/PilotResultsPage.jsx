import React from 'react';
import { useApp } from '../context/AppContext';
import {
  FileCheck2,
  TrendingUp,
  Clock,
  Coins,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  Layers,
  Recycle,
  Building2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function PilotResultsPage() {
  const { recyclers } = useApp();

  // Simulated 6-month monthly collection uplift data: Before vs After EcoChain Incentives (kg per month)
  const monthlyUpliftData = [
    { month: 'Month 1', baselineTraditional: 420, ecochainIncentivized: 610, upliftPct: '+45%' },
    { month: 'Month 2', baselineTraditional: 450, ecochainIncentivized: 740, upliftPct: '+64%' },
    { month: 'Month 3', baselineTraditional: 490, ecochainIncentivized: 890, upliftPct: '+81%' },
    { month: 'Month 4', baselineTraditional: 510, ecochainIncentivized: 1050, upliftPct: '+105%' },
    { month: 'Month 5', baselineTraditional: 530, ecochainIncentivized: 1190, upliftPct: '+124%' },
    { month: 'Month 6', baselineTraditional: 560, ecochainIncentivized: 1340, upliftPct: '+139%' }
  ];

  // Side by Side Matrix: Traditional vs EcoChain
  const comparisonMatrix = [
    {
      dimension: "Provenance & Traceability",
      traditional: "Manual paper manifests, periodic excel self-declarations, no end-to-end device serial visibility.",
      ecochain: "Cryptographic SHA-256 state transitions at every physical touchpoint with QR passports.",
      winner: "EcoChain"
    },
    {
      dimension: "Immutability & Fraud Resistance",
      traditional: "Easily tampered or backdated to claim false recycling targets and evade regulatory fines.",
      ecochain: "Append-only blockchain where any single byte weight modification invalidates the entire chain.",
      winner: "EcoChain"
    },
    {
      dimension: "EPR Compliance Enforcement",
      traditional: "Pervasive fake paper credit market; producers buy recycled certificates with zero physical waste collected.",
      ecochain: "Smart contracts auto-credit EPR only upon verified cryptographic proof of hazardous neutralization.",
      winner: "EcoChain"
    },
    {
      dimension: "Incentive Mechanics",
      traditional: "Low flat payments or delayed 3-6 month corporate vouchers; consumers prefer informal cash dealers.",
      ecochain: "Instant dynamic compensation pricing weight, hazard, condition, and streak with 60/30/10 split.",
      winner: "EcoChain"
    },
    {
      dimension: "Informal Sector Leakage",
      traditional: "~95% of e-waste leaks to unregulated scrap yards using open acid baths and cyanide extraction.",
      ecochain: "Starves hazardous informal channels by offering superior economics and formal collector margins.",
      winner: "EcoChain"
    },
    {
      dimension: "Toxic Hazard Neutralization",
      traditional: "Lead glass and lithium electrolyte dumped in urban waterways or burnt openly causing severe smog.",
      ecochain: "Final token payout strictly gated behind verified CPCB neutralization and vitrification audits.",
      winner: "EcoChain"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner with Simulated Data Disclaimer */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-tealbrand-900 via-emerald-950 to-slate-950 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-semibold">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <span>SIMULATED PILOT DATA • 6-Month Bengaluru Metro Field Trial (May - Oct 2026)</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Field Pilot Results & Empirical Validation
        </h1>

        <p className="text-xs sm:text-sm text-tealbrand-100 max-w-3xl leading-relaxed">
          To validate the reverse logistics protocol under real operational stresses, EcoChain conducted a simulated 6-month trial across
          three certified recyclers in Peenya, Bommasandra, and Whitefield. The trial evaluated collection uplift, traceability latency, and EPR fraud prevention.
        </p>
      </div>

      {/* 4 Summary Pilot Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Devices Tracked</span>
          <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            4,820 <span className="text-sm font-normal text-slate-500">units</span>
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
            100% auditable chain-of-custody
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg. Traceability Latency</span>
          <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">
            17.8 <span className="text-sm font-normal text-slate-500">hours</span>
          </div>
          <p className="text-xs text-slate-500">
            Down from 14-21 days in manual manifests
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Material Recovery Yield</span>
          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            92.4%
          </div>
          <p className="text-xs text-slate-500">
            Certified hydrometallurgical extraction
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tokens Disbursed</span>
          <div className="text-3xl font-black text-amber-500 font-mono">
            141,100 <span className="text-sm font-normal text-slate-500">ECTK</span>
          </div>
          <p className="text-xs text-slate-500">
            ₹3,10,420 INR direct citizen/collector payouts
          </p>
        </div>
      </div>

      {/* Recycler Facility Field Test Performance Breakdown */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            Field Test Performance Across 3 Participating Recyclers
          </h3>
          <p className="text-xs text-slate-500">
            Empirical metrics reported during the 6-month trial at certified industrial facilities in Bengaluru.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recyclers.map((rec) => (
            <div
              key={rec.id}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">{rec.name}</h4>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    Pilot Partner
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">{rec.address}</p>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Units Processed:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{rec.pilotData.devicesProcessed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Traceability Time:</span>
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{rec.pilotData.avgTraceabilityHours} hrs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Recovery Yield Rate:</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{rec.pilotData.recoveryRatePct}%</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-500">Incentives Disbursed:</span>
                    <span className="font-mono text-amber-600 dark:text-amber-400">{rec.pilotData.incentivePaidTokens.toLocaleString()} ECTK</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400">
                Authorized: {rec.authorizedHazards.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collection Uplift Chart: Before vs After Incentives */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Collection Volume Uplift: Baseline vs EcoChain Dynamic Incentives
            </h3>
            <p className="text-xs text-slate-500">
              Monthly collection intake (kg) demonstrating a <strong>+139% volume surge</strong> when transparent tokens replace flat legacy compensation.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-300 w-fit">
            Avg Uplift: +93.2%
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyUpliftData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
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
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="baselineTraditional" name="Baseline Traditional Volume (kg)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ecochainIncentivized" name="EcoChain Volume with Dynamic Incentives (kg)" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix Table */}
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            System Architecture Comparison: Traditional System vs EcoChain
          </h3>
          <p className="text-xs text-slate-500">
            Direct feature-by-feature evaluation across key reverse-logistics failure modes.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-5 py-4 w-1/4">Evaluation Dimension</th>
                <th className="px-5 py-4 w-3/8 text-rose-700 dark:text-rose-400">Traditional Reverse Logistics</th>
                <th className="px-5 py-4 w-3/8 text-emerald-700 dark:text-emerald-400">EcoChain Protocol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {comparisonMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                  <td className="px-5 py-4 font-bold text-slate-900 dark:text-white">
                    {row.dimension}
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-emerald-50/30 dark:bg-emerald-950/20">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{row.ecochain}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
