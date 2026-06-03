import React, { useState, useEffect } from 'react';
import { 
  Play, 
  TrendingUp, 
  Coins, 
  Music, 
  HelpCircle, 
  Plus, 
  LayoutDashboard, 
  FileAudio, 
  LogOut, 
  Users, 
  Compass, 
  Menu, 
  X,
  Sparkles,
  CheckCircle,
  Clock,
  User
} from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { ArtistDashboard } from './components/ArtistDashboard';
import { ReleaseWizard } from './components/ReleaseWizard';
import { CatalogView } from './components/CatalogView';
import { FinanceView } from './components/FinanceView';
import { DeadRockLogo } from './components/DeadRockLogo';

import { MusicRelease, PayoutRequest, StreamMetric } from './types';
import { 
  DEFAULT_RELEASES, 
  DEFAULT_PAYOUTS, 
  generateSimulatedMetrics, 
  calculateSummary 
} from './data';

type AppView = 'landing' | 'dashboard' | 'wizard' | 'catalog' | 'finance';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [releases, setReleases] = useState<MusicRelease[]>(DEFAULT_RELEASES);
  const [payouts, setPayouts] = useState<PayoutRequest[]>(DEFAULT_PAYOUTS);
  const [metrics, setMetrics] = useState<StreamMetric[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Artist login properties (from workspace credentials)
  const artistEmail = 'cedit033@gmail.com';

  // Seed metrics on launch
  useEffect(() => {
    const freshMetrics = generateSimulatedMetrics(releases);
    setMetrics(freshMetrics);
  }, []);

  // Recalculate metrics if releases list changes
  useEffect(() => {
    const updatedMetrics = generateSimulatedMetrics(releases);
    setMetrics(updatedMetrics);
  }, [releases]);

  // Calculate summary metrics
  const summary = calculateSummary(releases, payouts, metrics);

  // Handle saving new release from Wizard
  const handleSaveNewRelease = (newRelease: MusicRelease) => {
    setReleases([newRelease, ...releases]);
    
    // Show success notification banner
    setNotification({
      message: `🎉 '${newRelease.title}' successfully transmitted to Dead Rock QC compliance queues.`,
      type: 'success'
    });

    // Close notification after a short delay
    setTimeout(() => {
      setNotification(null);
    }, 5000);

    setCurrentView('catalog');
  };

  // Handle requesting high-fidelity mock payout cashout
  const handleRequestPayout = (amount: number, method: 'PayPal' | 'Bank Transfer' | 'Wire', recipient: string) => {
    const newPayout: PayoutRequest = {
      id: `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      amount,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
      paymentMethod: method,
      details: recipient
    };

    setPayouts([newPayout, ...payouts]);
    
    setNotification({
      message: `💸 Cashout withdrawal request for $${amount.toFixed(2)} received successfully.`,
      type: 'info'
    });

    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleLogout = () => {
    setCurrentView('landing');
  };

  // Sidebar navigation array
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Console Center', icon: LayoutDashboard, view: 'dashboard' as AppView },
    { id: 'wizard', label: 'Distribute Audio', icon: Plus, view: 'wizard' as AppView },
    { id: 'catalog', label: 'Release Cabinet', icon: FileAudio, view: 'catalog' as AppView },
    { id: 'finance', label: 'Splits & Wallet', icon: Coins, view: 'finance' as AppView },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      
      {/* Dynamic Success/Info Notification Banner */}
      {notification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 border border-zinc-800 rounded-xl px-5 py-3 shadow-2xl flex items-center gap-3 animate-slideDown max-w-sm sm:max-w-md">
          <span className="flex-1 text-xs font-semibold leading-normal text-zinc-200">
            {notification.message}
          </span>
          <button 
            onClick={() => setNotification(null)}
            className="text-zinc-500 hover:text-white font-bold text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* RENDER PUBLIC LANDING PAGE */}
      {currentView === 'landing' ? (
        <LandingPage onEnterPortal={() => setCurrentView('dashboard')} />
      ) : (
        
        /* RENDER INTERNAL ARTIST DIST PORTAL */
        <div className="flex-1 flex flex-col md:flex-row relative">
          
          {/* A. Left Sidebar navigation (Large Viewports only) */}
          <aside className="hidden md:flex flex-col w-64 bg-zinc-950 border-r border-zinc-900 shrink-0 relative z-30">
            
            {/* Sidebar branding */}
            <div className="h-20 px-6 border-b border-zinc-900/80 flex items-center shrink-0">
              <DeadRockLogo size="sm" />
            </div>

            {/* Profile widget summary */}
            <div className="p-5 border-b border-zinc-900/80">
              <div className="flex items-center gap-3 p-2 bg-zinc-900/40 rounded-xl border border-zinc-900 select-none">
                <div className="w-8 h-8 rounded-full bg-red-650 flex items-center justify-center font-bold font-mono text-zinc-50 text-xs">
                  DR
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-red-500 font-mono tracking-widest leading-none font-bold uppercase">Artist Account</p>
                  <p className="text-[11px] text-zinc-300 font-medium truncate mt-1">{artistEmail}</p>
                </div>
              </div>
            </div>

            {/* Core Navigation Items */}
            <nav className="flex-1 px-4 py-6 space-y-2">
              {NAV_ITEMS.map(item => {
                const isActive = currentView === item.view;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.view);
                      setIsMobileMenuOpen(false);
                    }}
                    id={`sidebar-link-${item.id}`}
                    className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-medium uppercase tracking-wider relative transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-red-650 text-white shadow-lg shadow-red-900/20' 
                        : 'text-zinc-400 hover:text-neutral-50 hover:bg-zinc-900/40'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Outgoing Exit trigger button */}
            <div className="p-4 border-t border-zinc-900">
              <button
                onClick={handleLogout}
                id="btn-sidebar-logout"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border border-zinc-900 text-zinc-500 hover:text-red-500 hover:bg-red-950/20 transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out Desk</span>
              </button>
            </div>

          </aside>

          {/* B. Mobile Top Navigation header & Drawer (Mobile Viewports only) */}
          <div className="md:hidden sticky top-0 z-40 bg-zinc-950 border-b border-zinc-900 flex items-center justify-between px-4 h-16 w-full shrink-0">
            <DeadRockLogo size="sm" />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
                id="btn-mobile-trigger"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile slide drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 top-16 bg-zinc-950 z-30 animate-fadeIn flex flex-col p-6 space-y-6">
              
              <div className="flex items-center gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-850">
                <div className="w-10 h-10 rounded-full bg-red-650 flex items-center justify-center font-bold text-zinc-50 font-mono">
                  DR
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-red-500 font-mono tracking-widest uppercase font-bold">Authorized portal</p>
                  <p className="text-xs text-zinc-300 font-semibold truncate mt-0.5">{artistEmail}</p>
                </div>
              </div>

              <div className="flex-1 space-y-2.5">
                {NAV_ITEMS.map(item => {
                  const isActive = currentView === item.view;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.view);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 px-4.5 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider relative transition-all ${
                        isActive 
                          ? 'bg-red-600 text-white' 
                          : 'text-zinc-400 hover:bg-zinc-900'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-4.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-zinc-900 hover:bg-zinc-800 text-red-500 text-center transition-colors border border-zinc-850"
              >
                Sign Out Portal
              </button>

            </div>
          )}

          {/* C. Primary Workspace Content Panel */}
          <main className="flex-1 bg-zinc-950 overflow-y-auto pb-16 md:pb-8">
            
            {/* Top Workspace status header (Desktop overview) */}
            <header className="hidden md:flex h-20 px-8 border-b border-zinc-900 bg-neutral-950/30 items-center justify-between shrink-0">
              <div className="flex items-center gap-3 text-xs text-zinc-500 select-none font-mono">
                <Clock className="w-4.5 h-4.5 text-zinc-650" />
                <span>Console Core Server Active • Release Window Year 2026</span>
              </div>

              <div className="flex items-center gap-4 text-xs">
                {/* Active user status tag */}
                <div className="flex items-center gap-2 text-zinc-400 font-medium">
                  <User className="w-4 h-4 text-zinc-500" />
                  <span>{artistEmail}</span>
                </div>
                <span className="h-4 w-px bg-zinc-800" />
                <button
                  onClick={() => setCurrentView('wizard')}
                  id="btn-header-distribute"
                  className="px-4 py-2 bg-red-650 hover:bg-red-500 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Distribute Single
                </button>
              </div>
            </header>

            {/* Dynamic View Swapper */}
            <div className="animate-fadeIn">
              {currentView === 'dashboard' && (
                <ArtistDashboard 
                  releases={releases} 
                  summary={summary} 
                  metrics={metrics}
                  onOpenReleaseWizard={() => setCurrentView('wizard')}
                />
              )}

              {currentView === 'wizard' && (
                <ReleaseWizard
                  onBack={() => setCurrentView('dashboard')}
                  onSave={handleSaveNewRelease}
                />
              )}

              {currentView === 'catalog' && (
                <CatalogView 
                  releases={releases} 
                />
              )}

              {currentView === 'finance' && (
                <FinanceView 
                  summary={summary} 
                  payouts={payouts} 
                  onRequestPayout={handleRequestPayout}
                />
              )}
            </div>

          </main>

        </div>
      )}

    </div>
  );
}

