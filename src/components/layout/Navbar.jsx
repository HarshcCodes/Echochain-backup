import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp, ROLES } from '../../context/AppContext';
import {
  Recycle,
  Coins,
  Sun,
  Moon,
  ShieldCheck,
  Truck,
  User,
  Building2,
  ChevronDown,
  Activity,
  Layers,
  Calculator,
  Compass,
  FileCheck2,
  Cpu
} from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme, role, setRole, activeConsumer, chain, validationResult } = useApp();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleSelect = (newRole) => {
    setRole(newRole);
    setRoleMenuOpen(false);

    // Automatically route to the dashboard for that role
    const routeMap = {
      Consumer: '/consumer',
      Collector: '/collector',
      Recycler: '/recycler',
      Producer: '/producer',
      Municipality: '/municipality'
    };
    navigate(routeMap[newRole] || '/');
  };

  const getRoleIcon = (roleId) => {
    switch (roleId) {
      case 'Consumer': return <User className="w-4 h-4 text-emerald-500" />;
      case 'Collector': return <Truck className="w-4 h-4 text-blue-500" />;
      case 'Recycler': return <Recycle className="w-4 h-4 text-tealbrand-500" />;
      case 'Producer': return <ShieldCheck className="w-4 h-4 text-amber-500" />;
      case 'Municipality': return <Building2 className="w-4 h-4 text-purple-500" />;
      default: return <User className="w-4 h-4 text-emerald-500" />;
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/85 dark:bg-slate-900/85 border-b border-emerald-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-tealbrand-500 to-emerald-400 p-0.5 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-emerald-400 transition-transform group-hover:rotate-45" />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-tealbrand-600 to-emerald-500 bg-clip-text text-transparent">
                  EcoChain
                </span>
                <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  Reverse Logistics
                </span>
              </div>
            </Link>

            {/* Main Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                  isActive('/')
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                Overview
              </Link>

              {/* Dynamic Role Dashboard Link */}
              <Link
                to={
                  role === 'Consumer' ? '/consumer' :
                  role === 'Collector' ? '/collector' :
                  role === 'Recycler' ? '/recycler' :
                  role === 'Producer' ? '/producer' : '/municipality'
                }
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  ['/consumer', '/collector', '/recycler', '/producer', '/municipality'].includes(location.pathname)
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>Dashboard</span>
                <span className="text-xs px-1.5 py-0.2 rounded-md bg-emerald-200/60 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
                  {role}
                </span>
              </Link>

              <Link
                to="/explorer"
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/explorer')
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Explorer</span>
              </Link>

              <Link
                to="/incentives"
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/incentives')
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Incentive Engine</span>
              </Link>

              <Link
                to="/pilot"
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/pilot')
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Pilot Results</span>
              </Link>

              <Link
                to="/architecture"
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/architecture')
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Architecture</span>
              </Link>
            </nav>
          </div>

          {/* Right actions: Role Switcher, EcoTokens, Dark Mode */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Live Block Height Badge */}
            <Link
              to="/explorer"
              title={validationResult.isValid ? "Blockchain verified valid" : "Cryptographic tamper detected!"}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono font-medium border transition-colors ${
                validationResult.isValid
                  ? 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                  : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-400 animate-pulse'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${validationResult.isValid ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              <span>#{chain.length - 1} blocks</span>
            </Link>

            {/* Token Balance Pill */}
            <Link
              to="/consumer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs sm:text-sm font-semibold shadow-sm hover:scale-[1.02] transition-transform"
              title="EcoTokens balance in your active wallet"
            >
              <Coins className="w-4 h-4 text-amber-500" />
              <span>{activeConsumer?.tokens?.toLocaleString() || 0}</span>
              <span className="text-[10px] text-amber-600/80 dark:text-amber-400/80 uppercase font-mono font-bold">ECTK</span>
            </Link>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-emerald-400 transition-all shadow-sm"
              >
                {getRoleIcon(role)}
                <span className="font-semibold">{role}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${roleMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {roleMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setRoleMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-30">
                    <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
                      Simulate Persona Role
                    </div>
                    <div className="mt-1 space-y-1">
                      {ROLES.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => handleRoleSelect(r.id)}
                          className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-all ${
                            role === r.id
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 font-semibold'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <div className="mt-0.5">{getRoleIcon(r.id)}</div>
                          <div>
                            <div className="text-xs font-semibold">{r.label}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                              {r.desc}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition-colors"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
