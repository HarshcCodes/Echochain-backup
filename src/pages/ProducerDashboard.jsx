import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  Printer,
  TrendingUp,
  Download,
  Building2,
  CheckCircle2,
  Flame,
  Award,
  Layers,
  ExternalLink
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ProducerDashboard() {
  const { producers, devices } = useApp();

  const [selectedBrand, setSelectedBrand] = useState('Volterra Electronics');
  const activeProducer = producers.find(p => p.brand === selectedBrand) || producers[0];

  // Calculate compliance percentage
  const compliancePct = Math.round((activeProducer.recycledKg / activeProducer.targetKg) * 1000) / 10;
  const isCompliant = compliancePct >= 100;
  const shortfallKg = Math.max(0, activeProducer.targetKg - activeProducer.recycledKg);

  // Filter devices belonging to this producer
  const brandDevices = devices.filter(d => d.brand === activeProducer.brand);
  const certifiedBrandDevices = brandDevices.filter(d => d.state === 'HazardousCertified');

  // Chart data comparing target vs recycled for all 4 brands
  const comparisonData = producers.map(p => ({
    brand: p.brand.split(' ')[0],
    fullName: p.brand,
    target: p.targetKg,
    recycled: p.recycledKg,
    pct: Math.round((p.recycledKg / p.targetKg) * 100)
  }));

  // Printable modal state
  const [showPrintReport, setShowPrintReport] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner: Brand Selector & Status */}
      <div className={`p-6 sm:p-8 rounded-3xl text-white shadow-xl relative overflow-hidden transition-all ${
        isCompliant
          ? 'bg-gradient-to-br from-emerald-800 via-tealbrand-900 to-slate-950'
          : 'bg-gradient-to-br from-rose-900 via-slate-900 to-slate-950'
      }`}>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className={`text-xs uppercase font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-md border ${
                isCompliant
                  ? 'bg-emerald-500/30 text-emerald-200 border-emerald-400/30'
                  : 'bg-rose-500/30 text-rose-200 border-rose-400/30 animate-pulse'
              }`}>
                {isCompliant ? 'EPR Compliant ✓' : 'NON-COMPLIANT (PENALTY RISK) ⚠️'}
              </span>
              <span className="text-xs text-slate-300">
                • CPCB Portal Ref: EPR-REG-2026/KA
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {activeProducer.brand}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
              Category: {activeProducer.category}. Official compliance portal under MoEFCC E-Waste Management Rules 2022.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-slate-300 font-medium">Select Producer Brand:</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-slate-950/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                {producers.map(p => (
                  <option key={p.id} value={p.brand}>
                    {p.brand} ({Math.round((p.recycledKg / p.targetKg) * 100)}% Recycled)
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowPrintReport(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all hover:scale-[1.02]"
            >
              <Printer className="w-4 h-4 text-emerald-600" />
              <span>Generate EPR Audit Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Non-compliant Alert Banner if shortfall exists */}
      {!isCompliant && (
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-900 flex items-start sm:items-center gap-3 text-xs text-rose-900 dark:text-rose-200">
          <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5 sm:mt-0" />
          <div className="flex-1">
            <strong>EPR Shortfall Alert:</strong> {activeProducer.brand} is currently at <strong>{compliancePct}%</strong> of its mandatory statutory target.
            A deficit of <strong>{shortfallKg.toLocaleString()} kg</strong> remains before the December 31 deadline. Unfulfilled quotas are subject to CPCB environmental compensation fines.
          </div>
        </div>
      )}

      {/* 3 Metric Cards + Compliance Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Statutory Target */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Annual CPCB Target</span>
          <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {activeProducer.targetKg.toLocaleString()} <span className="text-sm font-normal text-slate-500">kg</span>
          </div>
          <p className="text-xs text-slate-500">Mandated based on 3-year historical sales in India.</p>
        </div>

        {/* Card 2: Actual Recycled on Chain */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">On-Chain Verified Recycled</span>
          <div className={`text-3xl font-black font-mono ${isCompliant ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {activeProducer.recycledKg.toLocaleString()} <span className="text-sm font-normal text-slate-500">kg</span>
          </div>
          <p className="text-xs text-slate-500">100% cryptographic proof linked to hazardous disposal certificates.</p>
        </div>

        {/* Card 3: Compliance % Gauge */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Compliance Status</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
              isCompliant
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }`}>
              {compliancePct}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3.5 overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isCompliant
                  ? 'bg-gradient-to-r from-emerald-500 to-tealbrand-500'
                  : 'bg-gradient-to-r from-rose-500 to-amber-500'
              }`}
              style={{ width: `${Math.min(100, compliancePct)}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-slate-500">
            <span>0%</span>
            <span>Target: 100%</span>
            <span>{isCompliant ? 'Surplus' : 'Deficit'}</span>
          </div>
        </div>
      </div>

      {/* Multi-Brand Industry Comparison Bar Chart */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Producer EPR Benchmarking (Bengaluru Sector)</h3>
          <p className="text-xs text-slate-500">
            Comparison of statutory target vs verified recycled mass across electronics manufacturers.
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="brand" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="target" name="Target (kg)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="recycled" name="Recycled (kg)" radius={[4, 4, 0, 0]}>
                {comparisonData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.pct >= 100 ? '#10b981' : '#f43f5e'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-slate-400" />
            <span>Target Obligation (kg)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-emerald-500" />
            <span>Compliant Recycled (&ge; 100%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-rose-500" />
            <span>Non-Compliant Deficit (&lt; 100%)</span>
          </div>
        </div>
      </div>

      {/* Brand Specific Device Audit Trail */}
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            Verifiable Batch Chain for {activeProducer.brand} ({brandDevices.length} tracked)
          </h3>
          <p className="text-xs text-slate-500">
            Every device processed through certified reverse logistics provides cryptographically sealed EPR credits.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Device Passport ID</th>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Weight</th>
                <th className="px-4 py-3">Certified Recycler</th>
                <th className="px-4 py-3">Certificate / Proof</th>
                <th className="px-4 py-3">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {brandDevices.map((dev) => (
                <tr key={dev.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {dev.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                    {dev.model}
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {dev.weightKg} kg
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {dev.recycler || 'Assigned to Hub'}
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">
                    {dev.certificateId || 'In Progress'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] ${
                      dev.state === 'HazardousCertified'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {dev.state === 'HazardousCertified' ? 'EPR Credited ✓' : dev.state}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRINTABLE EPR AUDIT COMPLIANCE REPORT MODAL */}
      {showPrintReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-8 space-y-6 shadow-2xl my-8 border border-slate-300 print:shadow-none print:border-none print:m-0">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-xl">
                  EC
                </div>
                <div>
                  <h2 className="font-extrabold text-xl tracking-tight text-slate-900">
                    Central Pollution Control Board (CPCB)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Annual Extended Producer Responsibility (EPR) Certificate of Compliance
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPrintReport(false)}
                className="text-slate-400 hover:text-slate-700 p-1 print:hidden"
              >
                ✕
              </button>
            </div>

            {/* Certificate Details */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500 block">Producer Brand:</span>
                  <span className="font-bold text-base text-slate-900">{activeProducer.brand}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Registration Number:</span>
                  <span className="font-mono font-bold text-slate-900">EPR-IND-2026-KA-0941</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Statutory Annual Target:</span>
                  <span className="font-bold text-slate-900 font-mono">{activeProducer.targetKg.toLocaleString()} kg</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Cryptographically Audited Recycled:</span>
                  <span className="font-bold text-emerald-700 font-mono">{activeProducer.recycledKg.toLocaleString()} kg</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Compliance Realization:</span>
                  <span className={`font-black text-sm font-mono ${isCompliant ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {compliancePct}% ({isCompliant ? 'COMPLIANT' : 'NON-COMPLIANT'})
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Auditing Consensus Network:</span>
                  <span className="font-mono text-slate-900">EcoChain Polygon PoS Subnet</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <span className="text-slate-500 block">Verification Cryptographic Hash:</span>
                <span className="font-mono text-[10px] text-slate-700 break-all">
                  0x9c41f238b728e2026da89bfae71029410cb89710f2305719bc1a382190bb4123
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-500 leading-relaxed">
              This digital audit certificate confirms that the manufacturer named above has fulfilled its reverse logistics quotas via certified CPCB recycling partners. All physical transfers, hydrometallurgical yields, and hazardous neutralizations have been cryptographically authenticated.
            </div>

            <div className="flex items-center justify-between pt-4 border-t print:hidden">
              <button
                onClick={() => setShowPrintReport(false)}
                className="px-4 py-2 rounded-xl text-slate-600 font-semibold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official CPCB Audit Report</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
