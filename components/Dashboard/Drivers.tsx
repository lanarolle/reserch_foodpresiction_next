import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { SHAPValue } from '../../types';
import { motion } from 'framer-motion';

interface DriversProps {
  shapValues: SHAPValue[];
  itemLabel: string;
}

export const Drivers: React.FC<DriversProps> = ({ shapValues, itemLabel }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Global Feature Importance (SHAP)</CardTitle>
            <CardDescription>Primary drivers of {itemLabel} price fluctuations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {shapValues.map((val, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-stone-700">{val.feature}</span>
                  <span className="font-mono text-stone-500">{(val.value * 100).toFixed(1)}% influence</span>
                </div>
                <div className="relative w-full h-3 bg-stone-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${val.value * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="absolute h-full bg-nobel-gold rounded-full"
                  />
                </div>
              </div>
            ))}
            
            <div className="mt-8 p-4 bg-stone-50 rounded-xl border border-stone-200">
              <p className="text-xs text-stone-500 leading-relaxed italic">
                * Based on game-theoretic approach to explaining the output of the XGBoost regression model. Feature importance is calculated monthly.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card>
            <CardHeader>
               <CardTitle>Driver Analysis</CardTitle>
               <CardDescription>Qualitative insights into model behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-4 border-l-4 border-nobel-gold bg-nobel-gold/5 rounded-r-xl">
                  <h5 className="text-sm font-bold text-stone-900 mb-1">Lagging Momentum</h5>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Previous month price remains the strongest predictor, accounting for base market inertia.
                  </p>
               </div>
               <div className="p-4 border-l-4 border-blue-400 bg-blue-50 rounded-r-xl">
                  <h5 className="text-sm font-bold text-stone-900 mb-1">Economic Sensitivity</h5>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    USD exchange rates have a high correlation with imported commodities like Wheat and Dhal.
                  </p>
               </div>
               <div className="p-4 border-l-4 border-green-400 bg-green-50 rounded-r-xl">
                  <h5 className="text-sm font-bold text-stone-900 mb-1">Weather Lag</h5>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Rainfall effects typically show a 2-3 month lag in retail prices as production cycles stabilize.
                  </p>
               </div>
            </CardContent>
          </Card>

          <Card className="bg-stone-900 text-white">
            <CardContent className="p-8">
               <h4 className="text-xl font-serif text-nobel-gold mb-4">Model Architecture</h4>
               <ul className="space-y-4">
                  <li className="flex gap-3">
                    <span className="text-nobel-gold font-bold">01</span>
                    <div>
                      <p className="text-sm font-bold">XGBoost Regressor</p>
                      <p className="text-xs text-stone-400">Gradient boosted decision trees optimized for tabular time-series.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-nobel-gold font-bold">02</span>
                    <div>
                      <p className="text-sm font-bold">Recursive Multi-step</p>
                      <p className="text-xs text-stone-400">Predictions are generated using sliding windows of historical inputs.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-nobel-gold font-bold">03</span>
                    <div>
                      <p className="text-sm font-bold">Cross-Validation</p>
                      <p className="text-xs text-stone-400">Validated using TimeSeriesSplit (5 folds) to maintain temporal order.</p>
                    </div>
                  </li>
               </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
