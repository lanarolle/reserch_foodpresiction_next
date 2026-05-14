/**
 * Price Prediction Service
 * Client-side service for calling the ML prediction API
 */

export interface PredictionRequest {
  historical_prices: number[];
  future_periods?: number;
}

export interface PredictionResponse {
  historical_prices: number[];
  predicted_prices: number[];
  accuracy_score: number;
  model_info: string;
}

export interface MultivariateData {
  price: number;
  usd_lkr: number;
  diesel_lkr: number;
  rainfall_mm: number;
}

export interface MultivariatePredictRequest {
  historical_data: MultivariateData[];
  future_usd_lkr: number;
  future_diesel_lkr: number;
  future_rainfall_mm: number;
}

export interface MultivariatePredictResponse {
  predicted_price: number;
  accuracy_score: number;
  model_info: string;
}

export async function getPricePredictions(
  historicalPrices: number[],
  futurePeriods: number = 5
): Promise<PredictionResponse> {
  try {
    const response = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        historical_prices: historicalPrices,
        future_periods: futurePeriods,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Prediction failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Prediction service error:", error);
    throw error;
  }
}

export async function getMultivariatePrediction(
  historicalData: MultivariateData[],
  futureUsd: number,
  futureDiesel: number,
  futureRainfall: number
): Promise<MultivariatePredictResponse> {
  try {
    const response = await fetch("/api/predict/multivariate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        historical_data: historicalData,
        future_usd_lkr: futureUsd,
        future_diesel_lkr: futureDiesel,
        future_rainfall_mm: futureRainfall,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Multivariate prediction failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Multivariate prediction service error:", error);
    throw error;
  }
}

export async function checkMLBackendStatus(): Promise<boolean> {
  try {
    const response = await fetch("/api/predict", {
      method: "GET",
    });
    return response.ok;
  } catch {
    return false;
  }
}
