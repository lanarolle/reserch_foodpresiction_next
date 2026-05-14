<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 🌾 LankaPrice AI - Commodity Price Prediction Dashboard

**Research Topic**: Machine Learning-Driven Agricultural Commodity Price Forecasting & Market Analysis

## 📊 Research Overview

A comprehensive data science research platform for predicting and analyzing agricultural commodity prices in Sri Lankan markets using machine learning, explainable AI (SHAP), and advanced visualization techniques.

### Key Research Components:
- 🤖 **ML Price Prediction** - Linear Regression model for time-series forecasting
- 📈 **Price Trends Analysis** - Historical price movement visualization
- 🎯 **Model Drivers** - SHAP values for explainable AI insights
- 📊 **Multi-Market Support** - Colombo, Dambulla, Nuwara Eliya, Kurunegala
- 🥬 **Multiple Commodities** - Rice, Wheat, Dhal, Coconut, Eggs, Onion, Potato, Tomato

## 🏗️ Architecture

```
Frontend (Next.js + React)
├── Dashboard with 3 analytical views
├── Price Prediction Component (NEW - ML Engine)
├── Commodity & Market Selector
├── Interactive Visualizations (Recharts)
└── Responsive UI (Mobile + Desktop)

Backend
├── Python ML Engine (FastAPI)
├── Linear Regression Model
├── Data Service Layer
└── API Routes (Next.js)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend (ML):**
```bash
pip install -r ml_backend_requirements.txt
```

### 2. Set Environment Variables

Create `.env.local`:
```env
GEMINI_API_KEY=your_gemini_key
ML_BACKEND_URL=http://localhost:5000
```

### 3. Run the Application

**Terminal 1 - ML Backend:**
```bash
python ml_app.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Terminal 3 (Optional) - Type Checking:**
```bash
npm run tsc --watch
```

### 4. Access the Dashboard
Open `http://localhost:3000` in your browser

## 📋 Features

### Current Dashboard
- ✅ Price Overview & Metrics
- ✅ Historical Price Trends
- ✅ SHAP-based Model Driver Analysis
- ✅ Multi-commodity Support
- ✅ Market Area Selection

### ML Prediction Engine (NEW)
- ✅ Linear Regression Price Forecasting
- ✅ Historical Data Input Interface
- ✅ Future Period Configuration (1-20)
- ✅ Interactive Price Charts
- ✅ RMSE Accuracy Metrics
- ✅ Real-time Backend Status

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [INDEX.md](./INDEX.md) | Navigation & start guide |
| [QUICK_START.md](./QUICK_START.md) | 5-minute setup |
| [ML_SETUP.md](./ML_SETUP.md) | ML backend setup |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | Architecture overview |
| [INTEGRATION_EXAMPLES.tsx](./INTEGRATION_EXAMPLES.tsx) | Integration patterns |

## 🔬 Research Insights

### Data Sources
- Historical commodity prices from Sri Lankan markets
- Economic indicators (USD/LKR exchange rate, diesel prices)
- Climate data (rainfall, temperature)
- Market volatility metrics

### Analytical Approaches
1. **Descriptive Analytics** - Historical price trends
2. **Predictive Analytics** - ML-based forecasting
3. **Explainable AI** - SHAP values for model transparency
4. **Time-Series Analysis** - Seasonal patterns

### Key Findings
- Price volatility varies significantly by commodity
- External factors (fuel, exchange rates) impact prices
- Seasonal patterns evident in agricultural products
- Linear models provide baseline predictions

## 🎯 Use Cases

1. **Market Researchers** - Analyze price trends & patterns
2. **Policy Makers** - Understand agricultural economics
3. **Traders** - Make informed trading decisions
4. **Farmers** - Plan production & sales timing
5. **Data Scientists** - Experiment with ML models

## 📊 Technology Stack

### Frontend
- **Next.js 16.2** - React framework
- **TypeScript** - Type-safe code
- **Recharts** - Data visualization
- **Tailwind CSS** - UI styling
- **Framer Motion** - Animations

### Backend
- **FastAPI** - Python web framework
- **scikit-learn** - Machine learning
- **NumPy/Pandas** - Data processing
- **Uvicorn** - ASGI server

## 📁 Project Structure

```
nextjsreserch/
├── app/                              # Next.js app directory
│   ├── page.tsx                      # Main dashboard
│   ├── layout.tsx                    # Root layout
│   ├── api/
│   │   └── predict.ts                # ML API proxy
│   └── globals.css
│
├── components/                       # React components
│   ├── Dashboard/                    # Dashboard views
│   ├── ui/                           # UI components
│   └── PricePredictionComponent.tsx  # ML prediction UI
│
├── services/                         # Business logic
│   ├── dataService.ts                # Data fetching
│   └── predictionService.ts          # ML API service
│
├── ml_app.py                         # FastAPI backend
├── ml_backend_requirements.txt        # Python dependencies
│
└── docs/                             # Documentation
    ├── INDEX.md
    ├── QUICK_START.md
    ├── ML_SETUP.md
    └── PROJECT_STRUCTURE.md
```

## 🧪 Testing

### Test ML Backend
```bash
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"historical_prices":[100,105,102,110,108],"future_periods":5}'
```

### Test Frontend
```bash
npm run build
npm run lint
```

## 🔐 Research Integrity

- ✅ Open-source approach
- ✅ Reproducible results
- ✅ Data transparency
- ✅ Model explainability (SHAP)
- ✅ Version control
- ✅ Comprehensive documentation

## 📈 Future Enhancements

- [ ] Advanced ML models (ARIMA, LSTM, Prophet)
- [ ] Real-time market data integration
- [ ] API for external access
- [ ] Mobile app version
- [ ] Ensemble model predictions
- [ ] Confidence intervals
- [ ] Causal analysis
- [ ] Market basket analysis

## 🤝 Contributing

This is a research project. Contributions welcome for:
- New ML models
- Data validation improvements
- UI/UX enhancements
- Documentation updates
- Bug fixes

## 📖 Research Publication

**Project**: LankaPrice AI
**Domain**: Agricultural Economics & Data Science
**Keywords**: 
- Commodity price prediction
- Machine learning forecasting
- Explainable AI (SHAP)
- Market analysis
- Time-series forecasting
- Sri Lankan economy

## 📞 Support

- **Setup Issues**: See [QUICK_START.md](./QUICK_START.md)
- **ML Questions**: See [ML_SETUP.md](./ML_SETUP.md)
- **Architecture**: See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
- **Integration**: See [INTEGRATION_EXAMPLES.tsx](./INTEGRATION_EXAMPLES.tsx)

## 📄 License

Research Project - 2026
Created by RavTech Research Division

---

**Status**: ✅ Active Development | ML Module Complete | Ready for Research & Testing

View your app in AI Studio: https://ai.studio/apps/d1081fdf-0e70-4d06-b2b0-37a7d038a9e5
