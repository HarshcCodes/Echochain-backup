import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ToastContainer from './components/common/ToastContainer';

// Pages
import LandingPage from './pages/LandingPage';
import ConsumerDashboard from './pages/ConsumerDashboard';
import CollectorDashboard from './pages/CollectorDashboard';
import RecyclerDashboard from './pages/RecyclerDashboard';
import ProducerDashboard from './pages/ProducerDashboard';
import MunicipalityDashboard from './pages/MunicipalityDashboard';
import ExplorerPage from './pages/ExplorerPage';
import IncentiveEnginePage from './pages/IncentiveEnginePage';
import PilotResultsPage from './pages/PilotResultsPage';
import AboutArchitecturePage from './pages/AboutArchitecturePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-[#f8faf9] text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/consumer" element={<ConsumerDashboard />} />
              <Route path="/collector" element={<CollectorDashboard />} />
              <Route path="/recycler" element={<RecyclerDashboard />} />
              <Route path="/producer" element={<ProducerDashboard />} />
              <Route path="/municipality" element={<MunicipalityDashboard />} />
              <Route path="/explorer" element={<ExplorerPage />} />
              <Route path="/incentives" element={<IncentiveEnginePage />} />
              <Route path="/pilot" element={<PilotResultsPage />} />
              <Route path="/architecture" element={<AboutArchitecturePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
