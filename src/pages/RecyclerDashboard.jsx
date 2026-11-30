import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import {
  Recycle,
  CheckCircle2,
  FileCheck2,
  Scale,
  ShieldAlert,
  ArrowRight,
  Upload,
  Coins,
  Cpu,
  Flame,
  FileText,
  AlertCircle,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RecyclerDashboard() {
  const { devices, updateDeviceStage, recyclers, addToast } = useApp();

  const [activeFacilityId, setActiveFacilityId] = useState('rec-01');
  const activeFacility = recyclers.find(r => r.id === activeFacilityId) || recyclers[0];

  // Selected device for stage updating modal/drawer
  const [selectedDevice, setSelectedDevice] = useState(null);

  // Form states for stage progression
  const [targetStage, setTargetStage] = useState('Received');
  const [batchId, setBatchId] = useState('BATCH-2026-X8');
  const [fractions, setFractions] = useState('Circuit Boards, Lithium-ion Cell, Aluminum Housing');
  const [materialWeights, setMaterialWeights] = useState({
    copperGrams: 85,
    aluminiumGrams: 240,
    goldGrams: 0.045,
    plasticGrams: 120,
    lithiumGrams: 12,
    leadExtractedGrams: 0
  });
  const [certFileMock, setCertFileMock] = useState('CPCB_Hazardous_Clearance_2026.pdf');
  const [smartContractLogs, setSmartContractLogs] = useState([]);

  // Recycler pipeline devices (anything Collected or in processing)
  const facilityDevices = devices.filter(d =>
    d.state !== 'Registered'
  );

  const handleOpenStageModal = (device) => {
    setSelectedDevice(device);
    // Determine next natural stage
    if (device.state === 'Collected') setTargetStage('Received');
    else if (device.state === 'Received') setTargetStage('Dismantled');
    else if (device.state === 'Dismantled') setTargetStage('MaterialRecovered');
    else if (device.state === 'MaterialRecovered') setTargetStage('HazardousCertified');
  };

  const handleStageSubmit = (e) => {
    e.preventDefault();
    if (!selectedDevice) return;

    const stagePayload = {
      recycler: activeFacility.name,
      batchId: `BATCH-${selectedDevice.id.slice(4)}`,
      fractions: fractions.split(',').map(s => s.trim()),
      materials: materialWeights,
      certificateId: `CERT-${activeFacility.name.slice(0, 2).toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)}`
    };

    const isFinal = targetStage === 'HazardousCertified';

    updateDeviceStage(selectedDevice.id, targetStage, stagePayload);

    if (isFinal) {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });

      // Add smart contract log entry
      const logEntry = {
        timestamp: new Date().toLocaleTimeString(),
        deviceId: selectedDevice.id,
        brand: selectedDevice.brand,
        tokensTotal: selectedDevice.tokensRewarded,
        consumerShare: Math.round(selectedDevice.tokensRewarded * 0.6),
        collectorShare: Math.round(selectedDevice.tokensRewarded * 0.3),
        communityShare: Math.round(selectedDevice.tokensRewarded * 0.1),
        certId: stagePayload.certificateId,
        weightKg: selectedDevice.weightKg
      };
      setSmartContractLogs(prev => [logEntry, ...prev]);
    }

    setSelectedDevice(null);
  };

  const STAGES_ORDER = [
    { key: 'Collected', label: '1. Collected / In Transit' },
    { key: 'Received', label: '2. Received at Gate' },
    { key: 'Dismantled', label: '3. Dismantled & Segregated' },
    { key: 'MaterialRecovered', label: '4. Material Recovered' },
    { key: 'HazardousCertified', label: '5. Hazardous Certified ✓' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner: Recycler Facility Switcher */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-tealbrand-900 via-emerald-950 to-slate-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-tealbrand-500/30 text-tealbrand-200 border border-tealbrand-400/30">
                Authorized Recycler Floor
              </span>
              <span className="text-xs text-tealbrand-200">
                • CPCB Reg: {activeFacility.regNumber}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {activeFacility.name}
            </h1>
            <p className="text-xs sm:text-sm text-tealbrand-100 max-w-xl leading-relaxed">
              {activeFacility.address}. Certified for hydrometallurgical rare metal recovery and toxic neutralization under CPCB standards.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="text-[11px] text-tealbrand-200 font-medium">Facility Load</div>
              <div className="text-2xl font-black text-emerald-300 font-mono">
                {activeFacility.currentLoadTonnes} / {activeFacility.capacityTonnesPerMonth} <span className="text-xs font-normal">tonnes</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-tealbrand-200 font-medium">Select Recycling Facility:</label>
              <select
                value={activeFacilityId}
                onChange={(e) => setActiveFacilityId(e.target.value)}
                className="bg-slate-950/80 border border-tealbrand-400/40 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-tealbrand-400"
              >
                {recyclers.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.currentLoadTonnes} t)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Recycler Processing Stages Flow & Guide */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Recycle className="w-5 h-5 text-emerald-500" />
          <span>4-Stage Verifiable Recycling Protocol</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1">
            <span className="font-bold text-amber-600 dark:text-amber-400">Stage 1: Received</span>
            <p className="text-slate-500 text-[11px]">Gross weight checked at inbound gate, container tamper-seals verified.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1">
            <span className="font-bold text-purple-600 dark:text-purple-400">Stage 2: Dismantled</span>
            <p className="text-slate-500 text-[11px]">Clean manual & mechanical separation of PCBs, battery cells, and casing.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1">
            <span className="font-bold text-teal-600 dark:text-teal-400">Stage 3: Recovered</span>
            <p className="text-slate-500 text-[11px]">Hydrometallurgy extraction weights (gold, copper, lithium) verified.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">Stage 4: Certified & Rewarded</span>
            <p className="text-slate-500 text-[11px]">Toxic neutralization certified. Smart contract auto-disburses EcoTokens!</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Batches Queue & Live Smart Contract Log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Batches Table (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Device Batches</h3>
              <p className="text-xs text-slate-500">
                Click "Update Stage" to advance a device to the next verifiable checkpoint.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
              {facilityDevices.length} in Processing
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3">Device ID & Model</th>
                  <th className="px-4 py-3">Weight</th>
                  <th className="px-4 py-3">Current Stage</th>
                  <th className="px-4 py-3">Reward</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {facilityDevices.map((dev) => {
                  const isDone = dev.state === 'HazardousCertified';

                  return (
                    <tr key={dev.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                      <td className="px-4 py-3">
                        <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {dev.id}
                        </div>
                        <div className="text-slate-900 dark:text-white font-medium">
                          {dev.brand} {dev.model}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Owner: {dev.owner}
                        </div>
                      </td>

                      <td className="px-4 py-3 font-mono">
                        {dev.weightKg} kg
                      </td>

                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] ${
                          dev.state === 'HazardousCertified'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300'
                            : dev.state === 'MaterialRecovered'
                            ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-300'
                            : dev.state === 'Dismantled'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300'
                            : dev.state === 'Received'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                            : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300'
                        }`}>
                          {dev.state}
                        </span>
                      </td>

                      <td className="px-4 py-3 font-mono font-bold text-amber-600 dark:text-amber-400">
                        {dev.tokensRewarded} ECTK
                      </td>

                      <td className="px-4 py-3 text-right">
                        {isDone ? (
                          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Certified</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleOpenStageModal(dev)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-all hover:scale-[1.02]"
                          >
                            Advance Stage
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Smart Contract Escrow Execution Log (1 col) */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">Smart Contract Execution Log</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 animate-pulse">
                Auto-Disbursing
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              When stage 4 (Hazardous Certified) completes, contract `EwasteTracker.sol` autonomously calculates stakeholder splits and executes payment.
            </p>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {smartContractLogs.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1">
                  <div className="font-mono text-emerald-400">CONTRACT: 0x71C8A3...1B88</div>
                  <div>Status: Listening for HazardousCertified events...</div>
                  <div className="text-[11px] text-slate-500">Advance any batch to Stage 4 to watch the live smart-contract execution!</div>
                </div>
              ) : (
                smartContractLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-[11px] space-y-1 text-slate-300"
                  >
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>CALL: finalizeDeviceProcessing()</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <div>Device: <strong className="text-white">{log.deviceId}</strong> ({log.brand})</div>
                    <div>EPR Credit: <span className="text-emerald-300">+{log.weightKg} kg</span></div>
                    <div className="pt-1 border-t border-slate-800 text-amber-300 font-semibold">
                      Total Disbursed: {log.tokensTotal} ECTK
                    </div>
                    <div className="text-[10px] text-slate-400 space-y-0.5">
                      <div>↳ Consumer 60%: +{log.consumerShare} ECTK</div>
                      <div>↳ Collector 30%: +{log.collectorShare} ECTK</div>
                      <div>↳ Green Fund 10%: +{log.communityShare} ECTK</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* STAGE ADVANCEMENT MODAL */}
      {selectedDevice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {selectedDevice.id}
                </span>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Record Recycling Stage – {selectedDevice.brand} {selectedDevice.model}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDevice(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleStageSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">Target Stage to Record</label>
                <select
                  value={targetStage}
                  onChange={(e) => setTargetStage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100 font-semibold"
                >
                  <option value="Received">Stage 1: Received at Inbound Facility Gate</option>
                  <option value="Dismantled">Stage 2: Dismantled & Segregated</option>
                  <option value="MaterialRecovered">Stage 3: Material Recovered (Assay Weights)</option>
                  <option value="HazardousCertified">Stage 4: Hazardous Disposal Certified (Triggers Rewards!)</option>
                </select>
              </div>

              {/* Stage-specific inputs */}
              {targetStage === 'Dismantled' && (
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Segregated Fractions</label>
                  <input
                    type="text"
                    value={fractions}
                    onChange={(e) => setFractions(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-800 dark:text-slate-100"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Comma separated list of disassembled components</p>
                </div>
              )}

              {(targetStage === 'MaterialRecovered' || targetStage === 'HazardousCertified') && (
                <div className="space-y-2">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Recovered Materials Weights (Assay)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-[11px] text-slate-500">Gold (grams)</span>
                      <input
                        type="number"
                        step="0.001"
                        value={materialWeights.goldGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, goldGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Copper (grams)</span>
                      <input
                        type="number"
                        step="0.1"
                        value={materialWeights.copperGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, copperGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Aluminium (grams)</span>
                      <input
                        type="number"
                        step="0.1"
                        value={materialWeights.aluminiumGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, aluminiumGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Polymers (grams)</span>
                      <input
                        type="number"
                        step="0.1"
                        value={materialWeights.plasticGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, plasticGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Lithium (grams)</span>
                      <input
                        type="number"
                        step="0.1"
                        value={materialWeights.lithiumGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, lithiumGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Lead Glass (g)</span>
                      <input
                        type="number"
                        step="0.1"
                        value={materialWeights.leadExtractedGrams}
                        onChange={(e) => setMaterialWeights({ ...materialWeights, leadExtractedGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {targetStage === 'HazardousCertified' && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                    <span>Upload Mock Toxic Neutralization Certificate</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-dashed border-amber-400 text-amber-700 dark:text-amber-300 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Attach PDF Proof</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files?.[0]) setCertFileMock(e.target.files[0].name);
                        }}
                      />
                    </label>
                    <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">{certFileMock}</span>
                  </div>
                  <p className="text-[11px] text-amber-800 dark:text-amber-300">
                    Submitting this certification triggers the smart contract's automatic payout of <strong>{selectedDevice.tokensRewarded} EcoTokens</strong>.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDevice(null)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/30"
                >
                  Confirm & Mine Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
