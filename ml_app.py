"""
Machine Learning Price Prediction Backend
FastAPI server for price prediction using scikit-learn
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import numpy as np
from sklearn.linear_model import LinearRegression
import json
import os

app = FastAPI(title="Price Prediction API", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class PredictionRequest(BaseModel):
    historical_prices: List[float]
    future_periods: int = 5

class PredictionResponse(BaseModel):
    historical_prices: List[float]
    predicted_prices: List[float]
    accuracy_score: float
    model_info: str

class MultivariateData(BaseModel):
    price: float
    usd_lkr: float
    diesel_lkr: float
    rainfall_mm: float

class MultivariatePredictRequest(BaseModel):
    historical_data: List[MultivariateData]
    future_usd_lkr: float
    future_diesel_lkr: float
    future_rainfall_mm: float

class MultivariatePredictResponse(BaseModel):
    predicted_price: float
    accuracy_score: float
    model_info: str

# Global model
model = None
X_train = None
y_train = None

def train_model(historical_prices: List[float]):
    """Train linear regression model on historical data"""
    global model, X_train, y_train
    
    if len(historical_prices) < 2:
        raise ValueError("Need at least 2 historical data points")
    
    # Prepare training data: use indices as features
    X = np.array(range(len(historical_prices))).reshape(-1, 1)
    y = np.array(historical_prices)
    
    # Train model
    model = LinearRegression()
    model.fit(X, y)
    
    X_train = X
    y_train = y
    
    return model

def make_predictions(historical_prices: List[float], future_periods: int):
    """Generate price predictions for future periods"""
    
    # Train on historical data
    train_model(historical_prices)
    
    # Calculate model accuracy on training data
    train_predictions = model.predict(X_train)
    mse = np.mean((y_train - train_predictions) ** 2)
    rmse = np.sqrt(mse)
    
    # Make future predictions
    last_index = len(historical_prices) - 1
    future_indices = np.array(range(last_index + 1, last_index + future_periods + 1)).reshape(-1, 1)
    future_predictions = model.predict(future_indices)
    
    # Ensure predictions are realistic (non-negative prices)
    future_predictions = np.maximum(future_predictions, 0)
    
    return {
        "predicted_prices": future_predictions.tolist(),
        "rmse": float(rmse),
        "model_info": f"Linear Regression - Trained on {len(historical_prices)} data points"
    }

@app.get("/")
def read_root():
    """Health check endpoint"""
    return {
        "status": "active",
        "service": "Price Prediction ML API",
        "version": "1.0.0"
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_prices(request: PredictionRequest):
    """
    Predict future prices based on historical data
    
    Args:
        historical_prices: List of historical price values
        future_periods: Number of future periods to predict (default: 5)
    
    Returns:
        PredictionResponse with historical prices, predictions, and accuracy
    """
    try:
        if not request.historical_prices:
            raise ValueError("Historical prices cannot be empty")
        
        if request.future_periods < 1:
            raise ValueError("Future periods must be at least 1")
        
        # Make predictions
        result = make_predictions(request.historical_prices, request.future_periods)
        
        return PredictionResponse(
            historical_prices=request.historical_prices,
            predicted_prices=result["predicted_prices"],
            accuracy_score=result["rmse"],
            model_info=result["model_info"]
        )
    
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.post("/predict/multivariate", response_model=MultivariatePredictResponse)
async def predict_multivariate(request: MultivariatePredictRequest):
    """Predict future price based on custom USD, Diesel, and Rainfall inputs"""
    try:
        if len(request.historical_data) < 2:
            raise ValueError("Need at least 2 historical data points")
        
        # Prepare training data
        X = np.array([[d.usd_lkr, d.diesel_lkr, d.rainfall_mm] for d in request.historical_data])
        y = np.array([d.price for d in request.historical_data])
        
        # Train model
        mv_model = LinearRegression()
        mv_model.fit(X, y)
        
        # Calculate model accuracy on training data
        train_predictions = mv_model.predict(X)
        rmse = np.sqrt(np.mean((y - train_predictions) ** 2))
        
        # Predict future price
        X_future = np.array([[request.future_usd_lkr, request.future_diesel_lkr, request.future_rainfall_mm]])
        future_prediction = mv_model.predict(X_future)[0]
        
        # Ensure prediction is realistic
        future_prediction = max(0.0, float(future_prediction))
        
        return MultivariatePredictResponse(
            predicted_price=future_prediction,
            accuracy_score=float(rmse),
            model_info=f"Multivariate Linear Regression - Trained on {len(request.historical_data)} data points"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Multivariate prediction error: {str(e)}")

@app.post("/batch-predict")
async def batch_predict(requests: List[PredictionRequest]):
    """Predict prices for multiple datasets at once"""
    results = []
    for req in requests:
        try:
            result = await predict_prices(req)
            results.append({"success": True, "data": result})
        except HTTPException as e:
            results.append({"success": False, "error": e.detail})
    
    return results

@app.get("/model-info")
def get_model_info():
    """Get information about the current trained model"""
    if model is None:
        return {"status": "No model trained yet"}
    
    return {
        "status": "Model ready",
        "coefficient": float(model.coef_[0]) if model.coef_ is not None else None,
        "intercept": float(model.intercept_) if model.intercept_ is not None else None,
        "training_samples": len(X_train) if X_train is not None else 0
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 5000))
    uvicorn.run(app, host="0.0.0.0", port=port)
