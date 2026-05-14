# Machine Learning Price Prediction - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Python Dependencies
```bash
pip install -r ml_backend_requirements.txt
```

### Step 2: Start the ML Backend
```bash
python ml_app.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:5000
```

### Step 3: Start Next.js Development Server
In another terminal:
```bash
npm run dev
```

### Step 4: Import the Component
Add to `app/page.tsx` or any page:
```tsx
import { PricePrediction } from '@/components/PricePredictionComponent';

// Then use in your component:
<PricePrediction />
```

### Step 5: Test It Out
1. Navigate to http://localhost:3000
2. Enter historical prices (defaults to [100, 105, 102, 110, 108, 112])
3. Click "Generate Predictions"
4. See the price forecast chart!

## 📊 Example Prediction

**Input:**
- Historical Prices: [100, 105, 102, 110, 108, 112]
- Periods to Predict: 5

**Output:**
- Predicted Prices: [113.2, 115.4, 117.6, 119.8, 122.0]
- RMSE: ~2.1 (accuracy score)

## 🔧 Configuration

### Change ML Backend Port
```bash
PORT=5001 python ml_app.py
```

Then set environment in `.env.local`:
```env
ML_BACKEND_URL=http://localhost:5001
```

### Customize Component
Edit `/components/PricePredictionComponent.tsx`:
- Change default prices on line ~26
- Adjust min/max prediction periods on line ~150
- Customize colors and styling

## ✅ Verification Checklist

- [ ] Python backend running on port 5000
- [ ] Next.js frontend running on port 3000
- [ ] Component imported and visible on page
- [ ] Can enter prices without errors
- [ ] "Generate Predictions" button works
- [ ] Chart displays predictions
- [ ] Backend status shows "Connected"

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "ML Backend Offline" | Start Python backend: `python ml_app.py` |
| "Failed to connect" | Check if ports 3000 & 5000 are available |
| Component not showing | Ensure `npm install` was run |
| Chart not rendering | Check browser console for errors |
| Predictions too high/low | Normal for linear regression - add more historical data |

## 📚 API Reference (Python Backend)

Test directly with curl:

```bash
# Health check
curl http://localhost:5000/

# Make prediction
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "historical_prices": [100, 105, 102, 110, 108],
    "future_periods": 5
  }'

# Get model info
curl http://localhost:5000/model-info
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `ml_app.py` | Python ML backend with FastAPI |
| `ml_backend_requirements.txt` | Python dependencies |
| `components/PricePredictionComponent.tsx` | React UI component |
| `services/predictionService.ts` | Frontend API service |
| `app/predict.ts` | Next.js API route |
| `ML_SETUP.md` | Detailed setup guide |

## 🎓 Learning Resources

- LinearRegression: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html
- FastAPI Docs: https://fastapi.tiangolo.com/
- Recharts: https://recharts.org/

## 💡 Ideas for Enhancement

1. **Try different models**: ARIMA for time series, LSTM for sequences
2. **Add data validation**: Ensure prices are positive, normalized ranges
3. **Persist models**: Save trained models to avoid retraining
4. **Real data integration**: Connect to actual price feeds
5. **Model comparison**: Show multiple models side-by-side
6. **Confidence intervals**: Add uncertainty bands to predictions

---

**Need help?** Check `ML_SETUP.md` for detailed troubleshooting!
