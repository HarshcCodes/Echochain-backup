import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { RotateCcw, Blocks, ShieldCheck, ExternalLink, ArrowRight, Activity } from 'lucide-react';

export default function Footer() {
  const { chain, resetDemoData, validationResult } = useApp();

  // Get latest 5 blocks
  const latestBlocks = chain.slice(-5).reverse();

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md">
      {/* Live Blockchain Ticker Bar */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/60 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Live Chain Ticker</span>
            </div>
            <span className="text-slate-400 dark:text-slate-600">|</span>
            <span className="text-slate-500 font-mono text-[11px]">
              Latest #{chain.length - 1}
            </span>
          </div>

          {/* Scrolling / Animated 5 blocks */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto py-1 scrollbar-none">
            {latestBlocks.map((block) => (
              <Link
                key={block.index}
                to={`/explorer?q=${block.deviceId}`}
                className="flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors shadow-2xs group"
                title={`Block #${block.index} - Click to inspect in explorer`}
              >
                <Blocks className="w-3 h-3 text-emerald-500 group-hover:rotate-12 transition-transform" />
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">#{block.index}</span>
                <span className="text-slate-400 text-[10px] truncate max-w-[80px]">{block.eventType}</span>
                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  {block.hash.slice(0, 6)}…
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/explorer"
            className="flex items-center gap-1 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex-shrink-0 font-medium"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-100 text-sm tracking-tight">EcoChain Platform</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-mono">
                v1.0-demo
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md">
              Decentralized reverse-logistics & dynamic incentive infrastructure for verifiable e-waste recycling and Extended Producer Responsibility (EPR).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Link to="/consumer" className="hover:text-emerald-600 transition-colors">Consumer Hub</Link>
            <Link to="/collector" className="hover:text-emerald-600 transition-colors">Collector Hub</Link>
            <Link to="/recycler" className="hover:text-emerald-600 transition-colors">Recycler Floor</Link>
            <Link to="/producer" className="hover:text-emerald-600 transition-colors">EPR Compliance</Link>
            <Link to="/municipality" className="hover:text-emerald-600 transition-colors">City Heatmap</Link>
            <Link to="/pilot" className="hover:text-emerald-600 transition-colors">Pilot Field Data</Link>
          </div>

          {/* Reset Demo Data Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (window.confirm("Reset demo data? This will restore all 25 devices, 8 Bengaluru hubs, 4 producers, and recompute the initial 80+ block chain.")) {
                  resetDemoData();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-xs font-semibold transition-all shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-slate-400 text-[11px] gap-2">
          <div>
            Bengaluru Pilot Demo • Simulated on Polygon Amoy Subnet with SHA-256 Web Crypto
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${validationResult.isValid ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            <span>Chain Consensus: {validationResult.isValid ? 'Synchronized & Intact' : 'TAMPER DETECTED'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
