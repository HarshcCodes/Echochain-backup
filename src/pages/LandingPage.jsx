import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Recycle,
  ShieldCheck,
  Coins,
  QrCode,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  MapPin,
  Building2,
  Truck
} from 'lucide-react';

export default function LandingPage() {
  const { chain, devices } = useApp();

  const totalDevicesTracked = devices.length;
  const certifiedCount = devices.filter(d => d.state === 'HazardousCertified').length;
  const totalTokensAwarded = devices.reduce((sum, d) => sum + (d.tokensRewarded || 0), 0);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:py-24">
        {/* Glow ambient background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/20 via-tealbrand-400/20 to-emerald-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-xs animate-float">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>National E-Waste Reverse Logistics Protocol • Bengaluru Pilot</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-5xl mx-auto leading-[1.12]">
            Blockchain-Based E-Waste <br />
            <span className="bg-gradient-to-r from-emerald-600 via-tealbrand-500 to-emerald-400 bg-clip-text text-transparent">
              Reverse Logistics & Dynamic Incentives
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Eliminating hazardous informal recycling and EPR compliance fraud through tamper-proof lifecycle tracking,
            verifiable metallurgical proofs, and transparent multi-party token payouts.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/consumer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-tealbrand-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-[1.02] transition-all"
            >
              <QrCode className="w-5 h-5" />
              <span>Register Device & Earn Tokens</span>
            </Link>

            <Link
              to="/explorer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm sm:text-base shadow-sm hover:border-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all"
            >
              <Cpu className="w-5 h-5 text-emerald-500" />
              <span>Inspect Live Ledger ({chain.length} Blocks)</span>
            </Link>

            <Link
              to="/incentives"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-sm font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
            >
              <span>Simulate Incentive Engine</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Critical Problem Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-emerald-400">
                The Reverse Logistics Crisis
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Why Legacy E-Waste Supply Chains Are Broken
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Traditional paper-based manifest systems enable double-counting, toxic dumping, and lack accountability for producers and municipalities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
              {/* Stat 1 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-2 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center justify-between text-rose-400">
                  <span className="text-xs font-semibold uppercase tracking-wider">Formal Recycling</span>
                  <Flame className="w-4 h-4" />
                </div>
                <div className="text-4xl sm:text-5xl font-black text-rose-400 tracking-tight">
                  17.4%
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Only 17.4% of global e-waste is formally documented as collected and recycled. 82.6% is incinerated, discarded, or illegally trafficked.
                </p>
              </div>

              {/* Stat 2 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-2 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center justify-between text-amber-400">
                  <span className="text-xs font-semibold uppercase tracking-wider">India Informal Leakage</span>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="text-4xl sm:text-5xl font-black text-amber-400 tracking-tight">
                  ~95%
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  In India, ~95% of all consumer electronic waste flows to unorganized scrap yards using hazardous open acid baths and cyanide leaching.
                </p>
              </div>

              {/* Stat 3 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-2 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center justify-between text-emerald-400">
                  <span className="text-xs font-semibold uppercase tracking-wider">Annual Generation</span>
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
                  62 Mt
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Global electronic waste hit 62 million metric tonnes in 2024, expanding 5x faster than documented recycling capacity.
                </p>
              </div>

              {/* Stat 4 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-2 hover:border-tealbrand-400/40 transition-colors">
                <div className="flex items-center justify-between text-tealbrand-400">
                  <span className="text-xs font-semibold uppercase tracking-wider">EcoChain Solution</span>
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-4xl sm:text-5xl font-black text-tealbrand-400 tracking-tight">
                  100%
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Cryptographically verifiable chain-of-custody from consumer registration to hazardous neutralization and automated EPR credit audit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step How It Works Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            Closed-Loop Protocol
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            How EcoChain Works in 5 Verifiable Steps
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            From consumer registration to automated smart contract execution, every action is hashed into an immutable ledger.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-3 relative group">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Register</span>
              <QrCode className="w-4 h-4 text-emerald-500" />
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Consumer enters device type, brand, condition, and weight. The engine computes dynamic reward and generates a cryptographic QR badge.
            </p>
            <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-2 rounded-lg border border-emerald-200 dark:border-emerald-900">
              Block: DEVICE_REGISTERED
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-3 relative group">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Drop / Pickup</span>
              <MapPin className="w-4 h-4 text-blue-500" />
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Consumer drops device at one of 8 Bengaluru collection hubs or requests authorized doorstep pickup with GPS verification.
            </p>
            <div className="text-[11px] font-mono text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 p-2 rounded-lg border border-blue-200 dark:border-blue-900">
              Hub: Geo-tagged Intake
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-3 relative group">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Collect</span>
              <Truck className="w-4 h-4 text-indigo-500" />
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Authorized collector scans the QR code, verifies physical device parameters, seals the batch container, and transfers custody.
            </p>
            <div className="text-[11px] font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 p-2 rounded-lg border border-indigo-200 dark:border-indigo-900">
              Block: COLLECTION_CONFIRMED
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-3 relative group">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold text-lg">
              4
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Recycle</span>
              <Recycle className="w-4 h-4 text-tealbrand-500" />
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Certified recyclers (GreenLoop, EcoReborn, MetalCycle) record 4 stages: Received, Dismantled, Material Recovered, Hazardous Certified.
            </p>
            <div className="text-[11px] font-mono text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 p-2 rounded-lg border border-teal-200 dark:border-teal-900">
              Blocks: 4 Proof Checkpoints
            </div>
          </div>

          {/* Step 5 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-3 relative group">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold text-lg">
              5
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Reward</span>
              <Coins className="w-4 h-4 text-amber-500" />
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Smart contract autonomously disburses tokens: 60% Consumer, 30% Collector, 10% Community Fund, and certifies Producer EPR credit.
            </p>
            <div className="text-[11px] font-mono text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 p-2 rounded-lg border border-amber-200 dark:border-amber-900">
              Block: INCENTIVE_DISBURSED
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars of EcoChain */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-emerald-50/50 dark:bg-slate-900/40 border border-emerald-100 dark:border-slate-800 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              The Four Architectural Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Engineered specifically to solve the institutional gaps identified by environmental regulators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Tamper-Proof Tracking</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Every state transition is bound with SHA-256 cryptographic proofs. Any alteration in weight or metadata immediately breaks chain integrity.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Dynamic Incentive Engine</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Compensates consumers and collectors fairly based on device weight, refurbish condition, toxic hazard neutralization, and deposit speed.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Automated EPR Compliance</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Electronics manufacturers gain auditable, real-time proof of their Extended Producer Responsibility targets, preventing fraudulent paper credits.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Field-Tested Validation</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Backed by real-world simulation across 3 certified recyclers, 8 collection hubs, and 25 lifecycle devices with measurable collection uplift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-700 via-tealbrand-700 to-emerald-800 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to explore the decentralized reverse logistics network?</h2>
            <p className="text-sm text-emerald-100 max-w-xl">
              Switch roles to experience EcoChain as a Consumer, Collector, Recycler, Producer, or City Regulator.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/consumer"
              className="px-6 py-3 rounded-2xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 transition-colors shadow-md"
            >
              Start as Consumer
            </Link>
            <Link
              to="/pilot"
              className="px-6 py-3 rounded-2xl bg-emerald-900/60 border border-emerald-400/30 text-white font-semibold text-sm hover:bg-emerald-900/90 transition-colors"
            >
              View Pilot Report
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
