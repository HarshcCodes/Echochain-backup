import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Truck,
  Scan,
  CheckCircle2,
  MapPin,
  Navigation,
  Coins,
  PackageCheck,
  AlertCircle,
  Clock,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  BatteryCharging
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CollectorDashboard() {
  const { devices, confirmCollection, collectionPoints, addToast } = useApp();

  const [scanInput, setScanInput] = useState('');
  const [selectedHub, setSelectedHub] = useState('Indiranagar Circular Green Hub');

  // Filter devices awaiting collection
  const pendingIntakes = devices.filter(d => d.state === 'Registered');
  const myCollectedDevices = devices.filter(d => d.state !== 'Registered' && d.collector?.includes('Suresh Gowda'));

  // Collector earnings: 30% of total tokens from their collected devices
  const totalCollectorTokens = myCollectedDevices.reduce((sum, d) => sum + Math.round((d.tokensRewarded || 0) * 0.3), 0);
  const totalKgCollected = myCollectedDevices.reduce((sum, d) => sum + d.weightKg, 0);

  const handleManualScan = (e) => {
    e.preventDefault();
    if (!scanInput) return;

    const device = devices.find(d => d.id.toUpperCase() === scanInput.trim().toUpperCase());
    if (!device) {
      addToast({
        title: "Device Not Found",
        message: `No registration found for ID: ${scanInput}`,
        type: "error"
      });
      return;
    }

    if (device.state !== 'Registered') {
      addToast({
        title: "Already Collected",
        message: `Device ${device.id} is already in state: ${device.state}`,
        type: "warning"
      });
      return;
    }

    const success = confirmCollection(device.id, "Suresh Gowda (Collector #401)", selectedHub);
    if (success) {
      setScanInput('');
    }
  };

  const handleQuickCollect = (deviceId) => {
    confirmCollection(deviceId, "Suresh Gowda (Collector #401)", selectedHub);
  };

  // Simulated GPS route waypoints in Bengaluru
  const routeWaypoints = [
    { stop: 1, name: "Indiranagar Circular Green Hub (Base)", eta: "09:00 AM", status: "Completed", lat: "12.9784", lng: "77.6408", action: "Load 3 devices" },
    { stop: 2, name: "Aditi Sharma Residence (Doorstep)", eta: "09:45 AM", status: "Completed", lat: "12.9810", lng: "77.6440", action: "Intake Smartphone DEV-8801" },
    { stop: 3, name: "Koramangala 4th Block E-Kiosk", eta: "11:15 AM", status: "In Transit", lat: "12.9352", lng: "77.6245", action: "Intake 2 Tablets & 1 Laptop" },
    { stop: 4, name: "HSR Layout Sector 2 Citizen Point", eta: "01:30 PM", status: "Scheduled", lat: "12.9121", lng: "77.6446", action: "Intake Home Appliances" },
    { stop: 5, name: "GreenLoop Recyclers (Peenya Drop)", eta: "03:45 PM", status: "Scheduled", lat: "13.0285", lng: "77.5197", action: "Transfer Batch to Facility Gate" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Collector Profile Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-blue-500/30 text-blue-200 border border-blue-400/30">
                Collector Portal
              </span>
              <span className="text-xs text-blue-200">
                • Vehicle: E-Van KA-01-EL-4912 (EV 85% Charged)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Suresh Gowda (Collector #401)
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl leading-relaxed">
              Assigned Hub: <strong>{selectedHub}</strong>. Scan incoming consumer QR codes to seal batch custody and record verifiable collection blocks.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="text-[11px] text-blue-200 font-medium">Collector Earnings (30%)</div>
              <div className="text-2xl font-black text-amber-300 font-mono flex items-center gap-1">
                <Coins className="w-5 h-5 text-amber-400" />
                <span>{totalCollectorTokens.toLocaleString()}</span>
                <span className="text-xs">ECTK</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="text-[11px] text-blue-200 font-medium">Total Collected</div>
              <div className="text-2xl font-black text-emerald-300 font-mono">
                {totalKgCollected.toFixed(1)} <span className="text-xs font-normal">kg</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 col-span-2 sm:col-span-1">
              <div className="text-[11px] text-blue-200 font-medium">Van Capacity</div>
              <div className="text-base font-bold text-white flex items-center gap-1.5 mt-1">
                <BatteryCharging className="w-4 h-4 text-emerald-400" />
                <span>640 / 1,000 kg (64%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Scan & Pickup Pipeline */}
        <div className="lg:col-span-2 space-y-8">
          {/* Scan & Confirm Custody */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600">
                  <Scan className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Scan or Enter Device ID</h3>
                  <p className="text-xs text-slate-500">Mines COLLECTION_CONFIRMED block with GPS seal</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800">
                Hub: Indiranagar #1
              </span>
            </div>

            <form onSubmit={handleManualScan} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Scan QR or enter ID (e.g. DEV-8823-SP, DEV-8824-LT)"
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Confirm Custody</span>
              </button>
            </form>

            {/* Quick-select pending devices shortcut */}
            {pendingIntakes.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Quick scan from pending queue:</span>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  {pendingIntakes.map(d => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setScanInput(d.id)}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
                    >
                      {d.id} ({d.brand})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pending Pickup Requests Pipeline */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <span>Pending Devices for Collection ({pendingIntakes.length})</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Devices registered by citizens in Bengaluru awaiting custody confirmation.
                </p>
              </div>
            </div>

            {pendingIntakes.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">All registered devices collected!</p>
                <p className="text-xs text-slate-400">Great job. Switch to Consumer role to register more devices.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingIntakes.map((dev) => (
                  <div
                    key={dev.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                          {dev.id}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          Owner: {dev.owner}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {dev.brand} {dev.model}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {dev.type} • {dev.weightKg} kg • Condition: <span className="capitalize font-medium text-slate-700 dark:text-slate-300">{dev.condition}</span> • Target: {dev.collectorHub}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Collector 30%</div>
                        <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          +{Math.round(dev.tokensRewarded * 0.3)} ECTK
                        </div>
                      </div>
                      <button
                        onClick={() => handleQuickCollect(dev.id)}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm Pickup</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Simulated GPS Route & Transit Map */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Bengaluru EV Route</h3>
              </div>
              <span className="text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-300">
                GPS Live
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Autonomous route optimization calculated to minimize carbon emissions across Bengaluru city traffic corridors.
            </p>

            {/* Waypoints progression */}
            <div className="space-y-4 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
              {routeWaypoints.map((wp) => {
                const isCompleted = wp.status === 'Completed';
                const isInTransit = wp.status === 'In Transit';

                return (
                  <div key={wp.stop} className="flex items-start gap-3 relative z-10 text-xs">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isInTransit
                        ? 'bg-blue-500 text-white ring-4 ring-blue-100 dark:ring-blue-950 animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }`}>
                      {wp.stop}
                    </div>

                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-white">{wp.name}</span>
                        <span className="font-mono text-[10px] text-slate-400">{wp.eta}</span>
                      </div>
                      <p className="text-[11px] text-slate-500">{wp.action}</p>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className={`px-1.5 py-0.2 rounded font-medium ${
                          isCompleted
                            ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950'
                            : isInTransit
                            ? 'text-blue-700 bg-blue-50 dark:bg-blue-950 font-bold'
                            : 'text-slate-500 bg-slate-100 dark:bg-slate-800'
                        }`}>
                          {wp.status}
                        </span>
                        <span className="font-mono text-slate-400">GPS: {wp.lat}, {wp.lng}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>Remaining Dist: <strong>14.2 km</strong></span>
              <span>Estimated Drop ETA: <strong>03:45 PM</strong></span>
            </div>
          </div>

          {/* Collector Verification Standards Badge */}
          <div className="p-5 rounded-2xl bg-indigo-50/60 dark:bg-slate-800/40 border border-indigo-100 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-indigo-900 dark:text-indigo-200">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Chain-of-Custody Security</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Upon scanning, a cryptographic tamper-seal hash is written to the blockchain. The physical device is stored in tamper-evident sealed cargo bays until delivery to authorized recyclers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
