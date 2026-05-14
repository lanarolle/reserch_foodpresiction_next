/**
 * Price Prediction Component
 * Allows users to input historical prices and view ML predictions
 */

"use client";

import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, AlertCircle, Loader } from "lucide-react";
import { getPricePredictions, checkMLBackendStatus } from "../../services/predictionService";

interface PredictionChartData {
  period: number;
  historical_price?: number;
  predicted_price?: number;
}

export const PricePrediction: React.FC = () => {
  const [historicalPrices, setHistoricalPrices] = useState<number[]>([100, 105, 102, 110, 108, 112]);
  const [futurePeriods, setFuturePeriods] = useState<number>(5);
  const [predictions, setPredictions] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mlAvailable, setMlAvailable] = useState(true);
  const [accuracy, setAccuracy] = useState<number | null>(null);

  // Check if ML backend is available
  useEffect(() => {
    const checkBackend = async () => {
      const isAvailable = await checkMLBackendStatus();
      setMlAvailable(isAvailable);
    };
    checkBackend();
  }, []);

  const handlePredictClick = async () => {
    if (historicalPrices.length < 2) {
      setError("Please provide at least 2 historical price points");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getPricePredictions(historicalPrices, futurePeriods);
      setPredictions(result.predicted_prices);
      setAccuracy(result.accuracy_score);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to get predictions. Is the ML backend running?"
      );
      setMlAvailable(false);
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data
  const chartData: PredictionChartData[] = [
    ...historicalPrices.map((price, idx) => ({
      period: idx + 1,
      historical_price: price,
    })),
    ...predictions.map((price, idx) => ({
      period: historicalPrices.length + idx + 1,
      predicted_price: price,
    })),
  ];

  const handleAddPrice = () => {
    setHistoricalPrices([...historicalPrices, 100]);
  };

  const handleRemovePrice = (index: number) => {
    setHistoricalPrices(historicalPrices.filter((_, i) => i !== index));
  };

  const handlePriceChange = (index: number, value: number) => {
    const newPrices = [...historicalPrices];
    newPrices[index] = value;
    setHistoricalPrices(newPrices);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 flex items-center gap-2">
            <TrendingUp className="text-[#C5A059]" size={28} />
            Price Prediction Engine
          </h2>
          <p className="text-sm text-stone-500 mt-2">
            Use machine learning to forecast future prices based on historical data
          </p>
        </div>

        {/* Status Indicator */}
        <div
          className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${
            mlAvailable
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <div
            className={`w-2 h-2 rounded-full ${
              mlAvailable ? "bg-green-500" : "bg-red-500"
            }`}
          />
          {mlAvailable ? "ML Backend Connected" : "ML Backend Offline"}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-stone-100 h-fit">
          <h3 className="text-lg font-bold text-stone-900 mb-6">
            Historical Prices
          </h3>

          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {historicalPrices.map((price, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-sm text-stone-500 font-medium min-w-6">
                  P{index + 1}:
                </span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) =>
                    handlePriceChange(index, parseFloat(e.target.value) || 0)
                  }
                  className="flex-1 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-[#C5A059] outline-none"
                />
                {historicalPrices.length > 2 && (
                  <button
                    onClick={() => handleRemovePrice(index)}
                    className="text-red-500 hover:bg-red-50 p-1 rounded"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={handleAddPrice}
            className="w-full mb-6 px-4 py-2 text-sm font-medium text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors"
          >
            + Add Price Point
          </button>

          {/* Future Periods Input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-stone-700 block mb-2">
              Periods to Predict: {futurePeriods}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={futurePeriods}
              onChange={(e) => setFuturePeriods(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Predict Button */}
          <button
            onClick={handlePredictClick}
            disabled={loading || !mlAvailable}
            className="w-full bg-[#C5A059] text-white font-bold py-3 rounded-lg hover:bg-[#B8944E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {loading && <Loader size={18} className="animate-spin" />}
            {loading ? "Predicting..." : "Generate Predictions"}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2 text-sm text-red-700">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Accuracy Score */}
          {accuracy !== null && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900">
                Model RMSE: {accuracy.toFixed(4)}
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Lower values indicate better accuracy
              </p>
            </div>
          )}
        </div>

        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-stone-100">
          <h3 className="text-lg font-bold text-stone-900 mb-6">
            Price Forecast Visualization
          </h3>

          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis
                  dataKey="period"
                  stroke="#B4AEA8"
                  label={{ value: "Period", position: "insideBottomRight", offset: -5 }}
                />
                <YAxis
                  stroke="#B4AEA8"
                  label={{ value: "Price", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#F9F8F4",
                    border: "1px solid #E7E5E4",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="historical_price"
                  stroke="#C5A059"
                  strokeWidth={2}
                  dot={{ fill: "#C5A059", r: 4 }}
                  name="Historical Data"
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="predicted_price"
                  stroke="#9CA3AF"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "#9CA3AF", r: 4 }}
                  name="Predicted Data"
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-96 flex items-center justify-center text-stone-400">
              <p>Enter prices and click "Generate Predictions" to see the forecast chart</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
