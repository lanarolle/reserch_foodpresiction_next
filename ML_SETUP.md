# Machine Learning Price Prediction System

This project integrates a Python-based ML backend with a Next.js frontend for price prediction using linear regression.

## Project Structure

```
nextjsreserch/
├── ml_app.py                          # FastAPI application for ML predictions
├── ml_backend_requirements.txt         # Python dependencies
├── app/
│   ├── api/                           # API routes (Next.js 13+)
│   └── page.tsx                       # Main dashboard
├── services/
│   └── predictionService.ts           # Frontend service for API calls
└── components/
    └── PricePredictionComponent.tsx   # ML prediction UI component
```

## Setup Instructions

### Backend Setup (Python)

1. **Install Python dependencies:**
   ```bash
   pip install -r ml_backend_requirements.txt
   ```

2. **Start the ML backend server:**
   ```bash
   python ml_app.py
   ```
   
   The server will run on `http://localhost:5000` by default.
   
   To use a different port:
   ```bash
   PORT=5001 python ml_app.py
   ```

3. **Verify the backend is running:**
   ```bash
   curl http://localhost:5000/
   ```

### Frontend Setup (Next.js)

1. **Install Node.js dependencies (if not already done):**
   ```bash
   npm install
   ```

2. **Set environment variable (optional):**
   
   Create a `.env.local` file:
   ```env
   ML_BACKEND_URL=http://localhost:5000
   ```
   
   If not set, defaults to `http://localhost:5000`

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   
   Open http://localhost:3000 in your browser

## API Endpoints

### Python Backend (FastAPI)

- **GET** `/` - Health check
- **POST** `/predict` - Generate price predictions
- **POST** `/batch-predict` - Batch predict for multiple datasets
- **GET** `/model-info` - Get trained model information

### Request Format

```json
{
  "historical_prices": [100, 105, 102, 110, 108],
  "future_periods": 5
}
```

### Response Format

```json
{
  "historical_prices": [100, 105, 102, 110, 108],
  "predicted_prices": [113.2, 115.4, 117.6, 119.8, 122.0],
  "accuracy_score": 2.1455,
  "model_info": "Linear Regression - Trained on 5 data points"
}
```

## ML Model Details

- **Algorithm**: Linear Regression (scikit-learn)
- **Input**: Historical price data (list of floats)
- **Output**: Future price predictions
- **Accuracy Metric**: Root Mean Squared Error (RMSE)

The model automatically trains on provided historical data and makes predictions for the specified future periods.

## Frontend Usage

1. Navigate to the application
2. Enter historical price data in the input fields
3. Adjust the "Periods to Predict" slider (1-20)
4. Click "Generate Predictions"
5. View the forecast chart with historical and predicted prices
6. Check the RMSE accuracy score

## Troubleshooting

### ML Backend Not Connecting

If you see "ML Backend Offline" message:

1. Ensure Python backend is running: `python ml_app.py`
2. Check if port 5000 is available
3. Verify `ML_BACKEND_URL` environment variable is set correctly
4. Check backend server logs for errors

### CORS Issues

If you get CORS errors, the FastAPI backend should allow all origins by default. If needed, modify CORS settings in `ml_app.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Testing the ML Backend Directly

```bash
# Test health check
curl http://localhost:5000/

# Test prediction with sample data
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "historical_prices": [100, 105, 102, 110, 108],
    "future_periods": 5
  }'
```

## Future Enhancements

- [ ] Add more sophisticated ML models (ARIMA, LSTM)
- [ ] Implement model persistence and caching
- [ ] Add data validation and normalization
- [ ] Create dedicated ML feature page in dashboard
- [ ] Add support for multiple time series data
- [ ] Implement model performance metrics dashboard

## Dependencies

### Python Backend
- fastapi: Web framework
- uvicorn: ASGI server
- scikit-learn: ML library
- numpy: Numerical computations
- pandas: Data manipulation

### Next.js Frontend
- recharts: Chart visualization
- lucide-react: Icons
- tailwindcss: Styling
