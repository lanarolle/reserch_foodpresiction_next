/**
 * Example Integration of Price Prediction Component
 * Shows how to integrate the ML prediction feature into your dashboard
 */

"use client";

import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { PricePrediction } from '@/components/PricePredictionComponent';

/**
 * Option 1: Add as a new tab in the main dashboard
 * 
 * This shows how to add the Price Prediction component as another tab
 * alongside Overview, Trends, and Drivers
 */

export const EnhancedDashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'drivers' | 'prediction'>('overview');

  const tabs = [
    { id: 'overview', label: 'Predictions', icon: LayoutDashboard },
    { id: 'trends', label: 'Price Trends', icon: TrendingUp },
    { id: 'drivers', label: 'Model Drivers', icon: ShieldCheck },
    { id: 'prediction', label: 'ML Predictions', icon: Cpu }, // New tab!
  ] as const;

  return (
    <main className="flex-1 lg:ml-72 flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="p-6 space-y-1">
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
      </nav>

      {/* Content */}
      <div className="p-6 md:p-10">
        {activeTab === 'prediction' && <PricePrediction />}
        {/* Other tabs... */}
      </div>
    </main>
  );
};

/**
 * Option 2: Add to existing dashboard page
 * 
 * Add this to your existing app/page.tsx
 */
export const DashboardWithML = () => {
  return (
    <div className="space-y-10">
      {/* Existing dashboard components */}
      
      {/* Add the ML component */}
      <section className="border-t border-stone-100 pt-10">
        <PricePrediction />
      </section>
    </div>
  );
};

/**
 * Option 3: Create a dedicated ML page
 * 
 * Create app/ml/page.tsx with this content:
 */
export const MLPredictionPage = () => {
  return (
    <div className="min-h-screen bg-[#F9F8F4] py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-serif font-bold text-stone-900">
            Machine Learning Price Predictions
          </h1>
          <p className="text-lg text-stone-600 mt-3 max-w-2xl">
            Use advanced machine learning algorithms to forecast future prices 
            based on historical data. Adjust your inputs and see real-time predictions.
          </p>
        </header>

        {/* ML Prediction Component */}
        <PricePrediction />
      </div>
    </div>
  );
};

/**
 * Option 4: Minimal integration example
 * 
 * Simplest way to add the component:
 */
export const SimpleIntegration = () => {
  return (
    <div className="p-10">
      <PricePrediction />
    </div>
  );
};

/**
 * Usage Instructions:
 * 
 * 1. Choose one of the integration options above
 * 
 * 2. Import in your page/component:
 *    import { PricePrediction } from '@/components/PricePredictionComponent';
 * 
 * 3. Add to JSX:
 *    <PricePrediction />
 * 
 * 4. Make sure Python backend is running:
 *    python ml_app.py
 * 
 * 5. The component handles all:
 *    - API communication
 *    - Error handling
 *    - Loading states
 *    - Visualization
 */

export default SimpleIntegration;
