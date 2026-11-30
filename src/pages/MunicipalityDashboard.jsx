import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  Building2,
  TrendingUp,
  MapPin,
  AlertTriangle,
  Award,
  ShieldCheck,
  Flame,
  Layers,
  BarChart3
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

// Fix Leaflet marker icons in React Vite bundler
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom SVG marker for EcoChain hubs
const greenHubIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MunicipalityDashboard() {
  const { collectionPoints, devices, recyclers } = useApp();

  // Selected hub filter
  const [selectedHub, setSelectedHub] = useState(null);

  // Month-over-month formal vs informal e-waste diversion in Bengaluru (tonnes)
  const diversionData = [
    { month: 'May 2026', formal: 42, informal: 290, total: 332 },
    { month: 'Jun 2026', formal: 68, informal: 275, total: 343 },
    { month: 'Jul 2026', formal: 110, informal: 240, total: 350 },
    { month: 'Aug 2026', formal: 165, informal: 205, total: 370 },
    { month: 'Sep 2026', formal: 228, informal: 160, total: 388 },
    { month: 'Oct 2026', formal: 312, informal: 115, total: 427 }
  ];

  // Hotspot wards in Bengaluru with diversion stats
  const wardLeaderboard = [
    { rank: 1, ward: "Ward #80 Indiranagar", collectionTonnes: 78.4, complianceRate: "94.2%", leader: "Indiranagar Circular Green Hub" },
    { rank: 2, ward: "Ward #84 Whitefield EPIP", collectionTonnes: 69.1, complianceRate: "91.8%", leader: "Whitefield Tech Centre" },
    { rank: 3, ward: "Ward #151 Koramangala", collectionTonnes: 54.3, complianceRate: "88.5%", leader: "Koramangala Smart Kiosk" },
    { rank: 4, ward: "Ward #174 HSR Sector 2", collectionTonnes: 46.8, complianceRate: "86.1%", leader: "HSR Citizen Drop-off" },
    { rank: 5, ward: "Ward #192 Electronic City", collectionTonnes: 42.0, complianceRate: "84.7%", leader: "Phase 1 Logistics Hub" },
    { rank: 6, ward: "Ward #65 Malleshwaram", collectionTonnes: 38.5, complianceRate: "82.0%", leader: "Metro Green Station" },
    { rank: 7, ward: "Ward #153 Jayanagar 4th Block", collectionTonnes: 32.7, complianceRate: "79.4%", leader: "Community Bin Hub" },
    { rank: 8, ward: "Ward #4 Yelahanka New Town", collectionTonnes: 26.2, complianceRate: "76.2%", leader: "Yelahanka Eco-Hub" }
  ];

  // Hotspot toxic zones where informal acid baths were historically concentrated
  const hotspotAlerts = [
    { area: "SP Road & Chickpet Informal Corridor", risk: "CRITICAL", issue: "Uncertified lithium extraction and open solder heating", status: "82% Diverted to EcoChain Hubs" },
    { area: "Goraguntepalya Scrap Cluster", risk: "HIGH", issue: "Acid leaching of copper from PCB circuit boards", status: "Under KSPCB Enforcement" },
    { area: "Bommanahalli Industrial Belt", risk: "MEDIUM", issue: "Dumping of leaded cathode ray tube (CRT) funnels", status: "Collection Hub Established" }
  ];

  const totalCapacityKg = collectionPoints.reduce((sum, h) => sum + h.capacityKg, 0);
  const totalCurrentLoadKg = collectionPoints.reduce((sum, h) => sum + h.currentLoadKg, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-purple-950 via-slate-900 to-emerald-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-purple-500/30 text-purple-200 border border-purple-400/30">
                Bruhat Bengaluru Mahanagara Palike (BBMP) & KSPCB
              </span>
              <span className="text-xs text-purple-200">
                • Municipal E-Waste Oversight
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Bengaluru Reverse Logistics Command Center
            </h1>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl leading-relaxed">
              Real-time spatial monitoring of 8 collection hubs, formal vs informal leakage mitigation, and municipal ward recycling metrics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="text-[11px] text-purple-200 font-medium">Tracked Municipal Mass</div>
              <div className="text-2xl font-black text-emerald-300 font-mono">
                388.0 <span className="text-xs font-normal">tonnes</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <div className="text-[11px] text-purple-200 font-medium">Hub Capacity Used</div>
              <div className="text-2xl font-black text-amber-300 font-mono">
                {Math.round((totalCurrentLoadKg / totalCapacityKg) * 100)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* City Map: Leaflet with Bengaluru Hubs */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-500" />
              <span>Bengaluru Collection Network Map (OpenStreetMap)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Click on any green marker to inspect live capacity, operating hours, and supervisor contact.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800 w-fit">
            8 Certified Hubs Active
          </span>
        </div>

        {/* Map Container */}
        <div className="h-[420px] w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner z-0">
          <MapContainer
            center={[12.9716, 77.6100]}
            zoom={11}
            scrollWheelZoom={false}
            className="h-full w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {collectionPoints.map((hub) => (
              <Marker
                key={hub.id}
                position={[hub.lat, hub.lng]}
                icon={greenHubIcon}
              >
                <Popup className="rounded-xl">
                  <div className="p-2 space-y-1.5 text-xs text-slate-800">
                    <h4 className="font-bold text-sm text-emerald-800">{hub.name}</h4>
                    <p className="text-slate-600 text-[11px]">{hub.address}</p>
                    <div className="pt-1 border-t border-slate-200 space-y-0.5">
                      <div><strong>Load:</strong> {hub.currentLoadKg} / {hub.capacityKg} kg</div>
                      <div><strong>Hours:</strong> {hub.operatingHours}</div>
                      <div><strong>Officer:</strong> {hub.collectorInCharge}</div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Formal vs Informal Diversion Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Formal vs Informal E-Waste Diversion (Bengaluru)
              </h3>
              <p className="text-xs text-slate-500">
                Monthly progression showing shift from hazardous scrap channels to verified EcoChain reverse logistics.
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={diversionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFormal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInformal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                <Area type="monotone" dataKey="formal" name="Formal Tracked (t)" stroke="#10b981" fillOpacity={1} fill="url(#colorFormal)" />
                <Area type="monotone" dataKey="informal" name="Informal Leakage (t)" stroke="#f43f5e" fillOpacity={1} fill="url(#colorInformal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-8 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Formal Verified Flow (Surging)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span>Informal Leakage (Declining)</span>
            </div>
          </div>
        </div>

        {/* Hotspot Vulnerability Zones */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Informal Hotspot Zones</h3>
          </div>
          <p className="text-xs text-slate-500">
            High-risk zones monitored for unpermitted open burning and hazardous cyanide acid baths.
          </p>

          <div className="space-y-3">
            {hotspotAlerts.map((spot, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{spot.area}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                    {spot.risk}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px]">{spot.issue}</p>
                <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 pt-1">
                  ✓ {spot.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Municipal Wards Leaderboard */}
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Bengaluru Ward Reverse-Logistics Leaderboard</span>
          </h3>
          <p className="text-xs text-slate-500">
            Rankings of BBMP municipal divisions based on e-waste diverted from urban landfills.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Municipal Division</th>
                <th className="px-4 py-3">Total Diverted</th>
                <th className="px-4 py-3">E-Waste Compliance</th>
                <th className="px-4 py-3">Designated Hub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {wardLeaderboard.map((w) => (
                <tr key={w.rank} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-mono font-bold">
                    <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs ${
                      w.rank === 1 ? 'bg-amber-100 text-amber-800 font-black' :
                      w.rank === 2 ? 'bg-slate-200 text-slate-800' :
                      w.rank === 3 ? 'bg-amber-50 text-amber-900' : 'text-slate-500'
                    }`}>
                      #{w.rank}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                    {w.ward}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    {w.collectionTonnes} tonnes
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                    {w.complianceRate}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {w.leader}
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
