"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  ShieldCheck, 
  Search, 
  Menu as MenuIcon, 
  X, 
  Settings, 
  Bell,
  Cpu
} from 'lucide-react';
import { Commodity, Market } from '../types';
import { getHistoricalPrices, getSHAPValues, getCommodityMetadata } from '../services/dataService';
import { Select } from '../components/ui/Select';
import { Overview } from '../components/Dashboard/Overview';
import { Trends } from '../components/Dashboard/Trends';
import { Drivers } from '../components/Dashboard/Drivers';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'drivers'>('overview');
  const [selectedCommodity, setSelectedCommodity] = useState<Commodity>('rice_nadu');
  const [selectedMarket, setSelectedMarket] = useState<Market>('Colombo');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Derived data
  const historicalData = useMemo(() => getHistoricalPrices(selectedCommodity, selectedMarket), [selectedCommodity, selectedMarket]);
  const shapValues = useMemo(() => getSHAPValues(selectedCommodity), [selectedCommodity]);
  const metadata = useMemo(() => getCommodityMetadata(selectedCommodity), [selectedCommodity]);

  const latestPrice = historicalData[historicalData.length - 1];
  const prevPrice = historicalData[historicalData.length - 2];
  const forecastPrice = latestPrice.prediction || latestPrice.price * 1.02;

  const metrics = [
    { 
      label: 'Current Retail Price', 
      value: `Rs. ${latestPrice.price}`, 
      change: Math.round(((latestPrice.price - prevPrice.price) / prevPrice.price) * 100),
      trend: latestPrice.price > prevPrice.price ? ('up' as const) : ('down' as const)
    },
    { 
      label: 'USD/LKR Rate', 
      value: `Rs. ${latestPrice.usd_lkr?.toFixed(2)}`, 
      change: 0.5,
      trend: 'up' as const
    },
    { 
      label: 'Diesel Price', 
      value: `Rs. ${latestPrice.diesel_lkr?.toFixed(0)}`, 
      change: -2,
      trend: 'down' as const
    },
    { 
      label: 'Monthly Rainfall', 
      value: `${latestPrice.rainfall_mm?.toFixed(0)} mm`, 
      change: 15,
      trend: 'up' as const
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Predictions', icon: LayoutDashboard },
    { id: 'trends', label: 'Price Trends', icon: TrendingUp },
    { id: 'drivers', label: 'Model Drivers', icon: ShieldCheck },
  ] as const;

  const commodityOptions = [
    { value: 'rice_nadu', label: 'Nadu Rice' },
    { value: 'wheat_flour', label: 'Wheat Flour' },
    { value: 'dhal_mysore', label: 'Mysore Dhal' },
    { value: 'coconut', label: 'Coconut' },
    { value: 'eggs', label: 'Eggs' },
    { value: 'big_onion', label: 'Big Onion' },
    { value: 'potato', label: 'Potato' },
    { value: 'tomato', label: 'Tomato' },
  ];

  const marketOptions = [
    { value: 'Colombo', label: 'Colombo Hub' },
    { value: 'Dambulla', label: 'Dambulla Market' },
    { value: 'Nuwara Eliya', label: 'Nuwara Eliya' },
    { value: 'Kurunegala', label: 'Kurunegala' },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F9F8F4] font-sans flex text-stone-800">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-stone-100 p-6 space-y-10 fixed h-full z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-stone-900 rounded-xl flex items-center justify-center text-[#C5A059] shadow-lg">
            <Cpu size={24} />
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl leading-none">LankaPrice <span className="text-[#C5A059]">AI</span></h1>
            <p className="text-[10px] text-stone-400 font-bold tracking-[0.2em] uppercase mt-1">Research Dashboard by RavTech</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-4 ml-4">MAIN NAVIGATION</p>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'nav-item-active w-full' : 'nav-item w-full'}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-6">
          <div className="p-5 bg-stone-900 rounded-2xl text-white relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#C5A059]/10 rounded-full blur-2xl group-hover:bg-[#C5A059]/20 transition-all"></div>
            <h4 className="text-sm font-bold mb-2 relative z-10">Data Insights</h4>
            <p className="text-[10px] text-stone-400 leading-relaxed mb-4 relative z-10">
              New weather patterns detected in Nuwara Eliya may impact potato prices next quarter.
            </p>
            <button className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest relative z-10 hover:underline">
              Read Analysis
            </button>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 opacity-50 cursor-pointer hover:opacity-100 transition-opacity">
            <Settings size={18} />
            <span className="text-sm font-medium">Settings</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 bg-[#F9F8F4]/80 backdrop-blur-md border-b border-stone-100 sticky top-0 z-20 px-6 md:px-10 flex items-center justify-between">
          <button 
            className="lg:hidden p-2 text-stone-600"
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon />
          </button>

          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
            <input 
              type="text" 
              placeholder="Search markets or commodities..." 
              className="w-full bg-stone-100 border-none rounded-full py-2 px-10 text-sm focus:ring-2 focus:ring-[#C5A059]/20 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-stone-900">Admin Researcher</span>
              <span className="text-[10px] text-stone-400 tracking-wider font-medium">MAY 2026</span>
            </div>
            <div className="w-10 h-10 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-500 relative cursor-pointer hover:bg-stone-50">
              <Bell size={18} />
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
          {/* Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-100">
            <div>
              <h2 className="text-3xl font-serif font-bold text-stone-900">{metadata.label} Analysis</h2>
              <p className="text-sm text-stone-500 mt-2 max-w-md leading-relaxed">{metadata.description}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Select 
                label="Commodity"
                options={commodityOptions} 
                value={selectedCommodity}
                onChange={(e) => setSelectedCommodity(e.target.value as Commodity)}
              />
              <Select 
                label="Market Area"
                options={marketOptions}
                value={selectedMarket}
                onChange={(e) => setSelectedMarket(e.target.value as Market)}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <Overview 
                key="overview"
                metrics={metrics} 
                forecastPrice={forecastPrice}
                unit={latestPrice.unit}
                itemLabel={metadata.label}
                rawHistoricalData={historicalData}
              />
            )}
            {activeTab === 'trends' && (
              <Trends 
                key="trends"
                data={historicalData}
                itemLabel={metadata.label}
                marketLabel={selectedMarket}
              />
            )}
            {activeTab === 'drivers' && (
              <Drivers 
                key="drivers"
                shapValues={shapValues} 
                itemLabel={metadata.label}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="mt-auto p-10 border-t border-stone-100 bg-white">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-stone-900 rounded flex items-center justify-center text-[#C5A059] text-[10px] font-bold">LP</div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-900 tracking-widest uppercase">LankaPrice AI</span>
                  <span className="text-[10px] text-stone-500 font-medium">© 2026 RavTech. All rights reserved.</span>
                </div>
              </div>
              <div className="flex gap-8 text-xs font-medium text-stone-400">
                <a href="#" className="hover:text-stone-900 transition-colors">Documentation</a>
                <a href="#" className="hover:text-stone-900 transition-colors">Data Sources</a>
                <a href="#" className="hover:text-stone-900 transition-colors">API Status</a>
              </div>
           </div>
        </footer>
      </main>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside 
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 p-6 space-y-10 lg:hidden"
            >
               <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center text-[#C5A059] shadow-lg">
                      <Cpu size={18} />
                    </div>
                    <div>
                      <h1 className="font-serif font-bold text-lg leading-none">LankaPrice</h1>
                      <p className="text-[8px] text-stone-400 font-bold tracking-[0.1em] uppercase mt-0.5">By RavTech</p>
                    </div>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="text-stone-400"><X /></button>
               </div>
               
               <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={activeTab === tab.id ? 'nav-item-active w-full' : 'nav-item w-full'}
                  >
                    <tab.icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
