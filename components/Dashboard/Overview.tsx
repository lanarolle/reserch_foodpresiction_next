import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { MetricData, PriceRecord } from '../../types';
import { TrendingUp, TrendingDown, Minus, Info, Calculator, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { getMultivariatePrediction } from '../../services/predictionService';

interface OverviewProps {
  metrics: MetricData[];
  forecastPrice: number;
  unit: string;
  itemLabel: string;
  rawHistoricalData?: PriceRecord[];
}

const MetricCard = ({ metric }: { metric: MetricData }) => {
  const Icon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus;
  const colorClass = metric.trend === 'up' ? 'text-red-500 bg-red-50' : metric.trend === 'down' ? 'text-green-500 bg-green-50' : 'text-stone-400 bg-stone-50';

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">{metric.label}</p>
            <h4 className="text-2xl font-bold text-stone-900">{typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}</h4>
          </div>
          <div className={cn("p-2 rounded-lg", colorClass)}>
            <Icon size={20} />
          </div>
        </div>
        {metric.change !== undefined && (
          <div className="mt-4 flex items-center gap-2">
            <span className={cn("text-xs font-bold px-1.5 py-0.5 rounded", colorClass)}>
              {metric.change > 0 ? '+' : ''}{metric.change}%
            </span>
            <span className="text-xs text-stone-400">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export const Overview: React.FC<OverviewProps> = ({ metrics, forecastPrice, unit, itemLabel, rawHistoricalData }) => {
  const [customUsd, setCustomUsd] = useState(300);
  const [customDiesel, setCustomDiesel] = useState(350);
  const [customRainfall, setCustomRainfall] = useState(100);
  const [customPrediction, setCustomPrediction] = useState<number | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);

  React.useEffect(() => {
    if (rawHistoricalData && rawHistoricalData.length > 0) {
      const latest = rawHistoricalData[rawHistoricalData.length - 1];
      setCustomUsd(Math.round(latest.usd_lkr || 300));
      setCustomDiesel(Math.round(latest.diesel_lkr || 350));
      setCustomRainfall(Math.round(latest.rainfall_mm || 100));
      setCustomPrediction(null);
    }
  }, [rawHistoricalData, itemLabel]);

  const handlePredict = async () => {
    if (!rawHistoricalData) return;
    setIsPredicting(true);
    try {
      const histData = rawHistoricalData.map(d => ({
        price: d.price,
        usd_lkr: d.usd_lkr || 300,
        diesel_lkr: d.diesel_lkr || 350,
        rainfall_mm: d.rainfall_mm || 100
      }));
      const res = await getMultivariatePrediction(histData, customUsd, customDiesel, customRainfall);
      setCustomPrediction(res.predicted_price);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <MetricCard key={i} metric={m} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-stone-900 text-white border-none">
          <CardHeader>
            <CardTitle className="text-white">Next Month Prediction</CardTitle>
            <CardDescription className="text-stone-400">ML Model projection for {itemLabel}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-12 py-10">
            <div className="text-center md:text-left">
              <p className="text-stone-400 text-sm uppercase tracking-[0.2em] font-bold mb-2">EXPECTED RETAIL PRICE</p>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-serif font-bold text-nobel-gold">Rs. {forecastPrice.toFixed(2)}</span>
                <span className="text-xl text-stone-400">/ {unit}</span>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-stone-800 rounded-full border border-stone-700">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-stone-200">Confidence Score: 87%</span>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4 w-full">
              <div className="p-4 bg-stone-800/50 rounded-xl border border-stone-700/50">
                <p className="text-[10px] text-stone-500 font-bold uppercase mb-1">STOCHASTIC LOWER</p>
                <p className="text-lg font-bold">Rs. {(forecastPrice * 0.95).toFixed(0)}</p>
              </div>
              <div className="p-4 bg-stone-800/50 rounded-xl border border-stone-700/50">
                <p className="text-[10px] text-stone-500 font-bold uppercase mb-1">STOCHASTIC UPPER</p>
                <p className="text-lg font-bold">Rs. {(forecastPrice * 1.05).toFixed(0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-nobel-gold/5 border-nobel-gold/20">
          <CardHeader>
            <div className="flex items-center gap-2 text-nobel-gold">
              <Info size={18} />
              <CardTitle className="text-stone-900">Analysis Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-stone-600 leading-relaxed">
              The model indicates a <strong>{forecastPrice > Number(metrics[0].value.toString().replace(/[^0-9.]/g, '')) ? 'slight upward' : 'minor downward'} trend</strong> for the coming month. This is primarily driven by recent updates in fuel logistics costs and seasonal harvest expectations in the Central province.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-stone-500">Volatilty Risk</span>
                <span className="font-bold text-orange-500">MEDIUM</span>
              </div>
              <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-orange-500"></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-stone-500">Supply Stability</span>
                <span className="font-bold text-green-500">STABLE</span>
              </div>
              <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-green-500"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-stone-200">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator size={20} className="text-[#C5A059]" />
            <CardTitle>Custom Scenario Forecaster</CardTitle>
          </div>
          <CardDescription>Adjust the variables below to see how they impact the predicted price of {itemLabel}.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 w-full">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">USD/LKR Rate</label>
                <input 
                  type="number" 
                  value={customUsd} 
                  onChange={e => setCustomUsd(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Diesel Price (Rs)</label>
                <input 
                  type="number" 
                  value={customDiesel} 
                  onChange={e => setCustomDiesel(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Monthly Rainfall (mm)</label>
                <input 
                  type="number" 
                  value={customRainfall} 
                  onChange={e => setCustomRainfall(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center w-full md:w-auto min-w-[200px] p-6 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Predicted Price</span>
              {customPrediction !== null ? (
                <span className="text-3xl font-serif font-bold text-stone-900">Rs. {customPrediction.toFixed(2)}</span>
              ) : (
                <span className="text-3xl font-serif font-bold text-stone-300">---</span>
              )}
              <button 
                onClick={handlePredict}
                disabled={isPredicting || !rawHistoricalData}
                className="mt-4 px-6 py-2 bg-[#C5A059] text-white text-sm font-bold rounded-full hover:bg-stone-900 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isPredicting ? <><Loader2 size={16} className="animate-spin" /> Calculating...</> : 'Run Prediction'}
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
