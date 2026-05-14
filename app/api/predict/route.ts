import { NextRequest } from "next/server";

const ML_BACKEND_URL = process.env.ML_BACKEND_URL || "http://localhost:5000";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Call Python backend
    const response = await fetch(`${ML_BACKEND_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        historical_prices: body.historical_prices || [],
        future_periods: body.future_periods || 5,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return Response.json(
        { error: error.detail || "ML service error" },
        { status: response.status }
      );
    }

    const predictions = await response.json();
    return Response.json(predictions);
  } catch (error) {
    console.error("Prediction error:", error);
    return Response.json(
      { error: "Failed to connect to ML service" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const response = await fetch(`${ML_BACKEND_URL}/`, {
      method: "GET",
    });

    if (!response.ok) {
      return Response.json(
        { error: "ML service unavailable" },
        { status: 503 }
      );
    }

    const status = await response.json();
    return Response.json({ ...status, frontend_connected: true });
  } catch (error) {
    return Response.json(
      { error: "Cannot connect to ML service. Is the Python backend running?" },
      { status: 503 }
    );
  }
}
