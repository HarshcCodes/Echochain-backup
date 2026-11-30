import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Compass,
  Search,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Blocks,
  Clock,
  MapPin,
  User,
  ArrowRight,
  Copy,
  ChevronDown,
  ChevronUp,
  Flame,
  FileCode,
  ShieldAlert
} from 'lucide-react';
import { validateChain } from '../utils/crypto';

export default function ExplorerPage() {
  const { chain, devices, simulateTamper, resetDemoData, validationResult } = useApp();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('DEV-8801-XQ');
  const [validationReport, setValidationReport] = useState(null);
  const [validating, setValidating] = useState(false);
  const [expandedBlocks, setExpandedBlocks] = useState({});

  // Auto-fill search query from URL parameter if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
    }
  }, [location.search]);

  // Run validation
  const handleValidateChain = () => {
    setValidating(true);
    setTimeout(() => {
      const res = validateChain(chain);
      setValidationReport(res);
      setValidating(false);
    }, 250);
  };

  const handleSimulateTamper = () => {
    // Tamper block index 2 (a collection event)
    simulateTamper(2);
    // Re-run validation so it visibly fails immediately
    setTimeout(() => {
      const res = validateChain(chain);
      setValidationReport(res);
    }, 100);
  };

  const toggleExpand = (idx) => {
    setExpandedBlocks(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Filter chain blocks based on search query
  const queryTrim = searchQuery.trim().toLowerCase();
  const matchingBlocks = chain.filter(b => {
    if (!queryTrim) return true;
    return (
      b.deviceId.toLowerCase().includes(queryTrim) ||
      b.eventType.toLowerCase().includes(queryTrim) ||
      b.actor.toLowerCase().includes(queryTrim) ||
      b.hash.toLowerCase().includes(queryTrim) ||
      b.index.toString() === queryTrim
    );
  });

  // Preset search shortcuts
  const sampleDevices = [
    { id: 'DEV-8801-XQ', label: 'DEV-8801-XQ (Fully Recycled & Paid)' },
    { id: 'DEV-8806-LT', label: 'DEV-8806-LT (Materials Recovered)' },
    { id: 'DEV-8811-SP', label: 'DEV-8811-SP (Dismantled)' },
    { id: 'DEV-8823-SP', label: 'DEV-8823-SP (Newly Registered)' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
                Immutable Ledger Explorer
              </span>
              <span className="text-xs text-slate-300">
                • Consensus: SHA-256 Web Crypto
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Reverse Logistics Blockchain Explorer
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Verify immutable device histories, inspect block proofs, or simulate tampering to observe real-time cryptographic consensus rejection.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleValidateChain}
              disabled={validating}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{validating ? 'Computing Hashes…' : 'Validate Chain (Verify Proofs)'}</span>
            </button>

            <button
              onClick={handleSimulateTamper}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-600/80 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm border border-rose-400/40 shadow-sm transition-all hover:scale-[1.02]"
              title="Fraudulently alters block data without consensus to demonstrate immutability"
            >
              <Flame className="w-4 h-4 text-rose-200" />
              <span>Simulate Tamper</span>
            </button>

            <button
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
              title="Reset chain back to pristine verified state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Chain</span>
            </button>
          </div>
        </div>
      </div>

      {/* Validation Status Banner (Appears when clicked or on tamper) */}
      {(validationReport || !validationResult.isValid) && (
        <div className={`p-5 rounded-3xl border transition-all ${
          (validationReport?.isValid ?? validationResult.isValid)
            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
            : 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 dark:border-rose-900 text-rose-900 dark:text-rose-100 animate-pulse'
        }`}>
          <div className="flex items-start gap-3">
            {(validationReport?.isValid ?? validationResult.isValid) ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 space-y-1 text-xs">
              <h3 className="font-bold text-sm sm:text-base">
                {(validationReport?.isValid ?? validationResult.isValid)
                  ? 'Cryptographic Verification Passed: Chain is 100% Valid & Intact ✓'
                  : 'CRYPTOGRAPHIC TAMPER DETECTED: Chain Verification Failed! ⚠️'}
              </h3>
              <p className="leading-relaxed">
                {validationReport?.reason || validationResult.reason}
              </p>
              {!(validationReport?.isValid ?? validationResult.isValid) && (
                <div className="pt-2 flex items-center gap-3">
                  <span className="font-semibold text-rose-700 dark:text-rose-300">
                    Tampered Block Index: #{validationReport?.invalidIndex ?? validationResult.invalidIndex}
                  </span>
                  <button
                    onClick={resetDemoData}
                    className="px-3 py-1 rounded-xl bg-rose-600 text-white font-bold text-xs"
                  >
                    Restore Legitimate Chain
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Bar & Shortcuts */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Device ID, Block #, Event Type, Actor, or SHA-256 Hash..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-white font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-700"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick sample chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-400 font-semibold">Quick Presets:</span>
          {sampleDevices.map(item => (
            <button
              key={item.id}
              onClick={() => setSearchQuery(item.id)}
              className={`px-3 py-1 rounded-xl font-mono text-[11px] transition-colors border ${
                searchQuery === item.id
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline of Matched Lifecycle Events */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Blocks className="w-5 h-5 text-emerald-500" />
              <span>Cryptographic Lifecycle Timeline ({matchingBlocks.length} Blocks)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Sequential cryptographic proofs linked by previous block SHA-256 hashes.
            </p>
          </div>
        </div>

        {matchingBlocks.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <Compass className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No blocks found matching "{searchQuery}"</p>
            <p className="text-xs text-slate-500">Try searching for a different Device ID or reset search filter.</p>
          </div>
        ) : (
          <div className="space-y-6 relative before:absolute before:left-5 before:top-4 before:bottom-4 before:w-0.5 before:bg-emerald-200 dark:before:bg-emerald-950/80">
            {matchingBlocks.map((block) => {
              const isExpanded = expandedBlocks[block.index];
              const isTamperedBlock = !validationResult.isValid && (validationResult.invalidIndex === block.index);

              return (
                <div
                  key={block.index}
                  className={`relative z-10 pl-12 transition-all ${
                    isTamperedBlock ? 'animate-bounce' : ''
                  }`}
                >
                  {/* Timeline Node Badge */}
                  <div className={`absolute left-2.5 top-5 -translate-x-1/2 w-6 h-6 rounded-full border-2 flex items-center justify-center font-mono font-bold text-[10px] ${
                    isTamperedBlock
                      ? 'bg-rose-500 text-white border-rose-300 ring-4 ring-rose-200 dark:ring-rose-950'
                      : 'bg-emerald-500 text-white border-white dark:border-slate-900 shadow-sm'
                  }`}>
                    {block.index}
                  </div>

                  {/* Block Content Card */}
                  <div className={`rounded-3xl p-5 sm:p-6 border shadow-xs transition-all ${
                    isTamperedBlock
                      ? 'bg-rose-50/90 dark:bg-rose-950/70 border-rose-400 dark:border-rose-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-md'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          Block #{block.index}
                        </span>
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {block.eventType}
                        </span>
                        {block.deviceId !== 'GENESIS' && (
                          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                            {block.deviceId}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{new Date(block.timestamp).toLocaleString()}</span>
                        </span>
                      </div>
                    </div>

                    {/* Actor & Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <User className="w-4 h-4 text-emerald-500" />
                        <span>Actor: <strong>{block.actor}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-4 h-4 text-blue-500" />
                        <span>Location: <strong>{block.location}</strong></span>
                      </div>
                    </div>

                    {/* Hashes: PrevHash & Hash */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 font-mono text-xs space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
                        <span className="text-slate-400">Previous Hash (prevHash):</span>
                        <span className="text-slate-600 dark:text-slate-400 truncate max-w-sm">
                          {block.prevHash}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-bold">
                        <span className="text-emerald-600 dark:text-emerald-400">Block SHA-256 Hash:</span>
                        <span className="text-emerald-700 dark:text-emerald-300 truncate max-w-sm">
                          {block.hash}
                        </span>
                      </div>
                    </div>

                    {/* Payload viewer toggle */}
                    <div className="pt-3 flex items-center justify-between">
                      <button
                        onClick={() => toggleExpand(block.index)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-colors"
                      >
                        <FileCode className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Hide Payload JSON' : 'Inspect Block Data'}</span>
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>

                      {isTamperedBlock && (
                        <span className="text-xs font-bold text-rose-600 animate-pulse">
                          ⚠️ Fraudulent modification detected in this block!
                        </span>
                      )}
                    </div>

                    {/* Expandable JSON Payload */}
                    {isExpanded && (
                      <div className="mt-3 p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-[11px] overflow-x-auto border border-slate-800">
                        <pre>{JSON.stringify(block.data, null, 2)}</pre>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
