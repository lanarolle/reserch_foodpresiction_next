import { NextRequest } from "next/server";

const ML_BACKEND_URL = process.env.ML_BACKEND_URL || "http://localhost:5000";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Call Python backend
    const response = await fetch(`${ML_BACKEND_URL}/predict/multivariate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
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
    console.error("Multivariate Prediction error:", error);
    return Response.json(
      { error: "Failed to connect to ML service" },
      { status: 500 }
    );
  }
}
