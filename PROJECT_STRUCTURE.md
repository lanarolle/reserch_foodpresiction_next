# Project Structure - ML Price Prediction

## Complete File Tree

```
nextjsreserch/
│
├── 📄 ml_app.py (⭐ MAIN ML BACKEND)
│   └── FastAPI server with LinearRegression model
│       - GET / (health check)
│       - POST /predict (main prediction endpoint)
│       - POST /batch-predict (bulk predictions)
│       - GET /model-info (model statistics)
│
├── 📄 ml_backend_requirements.txt
│   └── Python dependencies for ML backend
│       - fastapi
│       - uvicorn
│       - scikit-learn
│       - numpy
│       - pandas
│
├── 📁 app/
│   ├── 📄 predict.ts (⭐ API PROXY ROUTE)
│   │   └── POST/GET handler proxying to Python backend
│   │
│   ├── 📄 page.tsx
│   │   └── Main dashboard (existing)
│   │
│   ├── 📁 api/ (next-gen app directory structure)
│   │   └── (Note: API routes in app/ directory)
│   │
│   └── 📄 layout.tsx
│
├── 📁 services/
│   └── 📄 predictionService.ts (⭐ FRONTEND API SERVICE)
│       └── TypeScript service for API communication
│           - getPricePredictions()
│           - checkMLBackendStatus()
│           - Type definitions
│
├── 📁 components/
│   └── 📄 PricePredictionComponent.tsx (⭐ MAIN UI COMPONENT)
│       └── Full React component with:
│           - Input management (add/remove prices)
│           - Future periods slider
│           - Prediction button
│           - Error handling
│           - Status indicator
│           - Recharts visualization
│
├── 📁 lib/
│   └── (existing utilities)
│
├── 📁 public/
│   └── (static assets)
│
├── 📄 package.json
│   └── Node.js dependencies (existing)
│       - recharts
│       - next
│       - react
│       - tailwindcss
│
├── 📄 tsconfig.json
│   └── TypeScript configuration
│
├── 📄 tailwind.config.js
│   └── Tailwind styling configuration
│
├── 📄 next.config.js
│   └── Next.js configuration
│
├── 📄 .env.local (OPTIONAL)
│   └── ML_BACKEND_URL=http://localhost:5000
│
├── 📚 DOCUMENTATION
│   ├── 📄 ML_SETUP.md (4.5 KB)
│   │   └── Complete setup and troubleshooting guide
│   │
│   ├── 📄 QUICK_START.md (3.7 KB)
│   │   └── Get started in 5 minutes
│   │
│   ├── 📄 ML_IMPLEMENTATION_SUMMARY.md (4.5 KB)
│   │   └── Overview of all implemented features
│   │
│   ├── 📄 INTEGRATION_EXAMPLES.tsx (3.7 KB)
│   │   └── 4 different ways to integrate the component
│   │
│   ├── 📄 VERIFICATION_CHECKLIST.md (5.4 KB)
│   │   └── Implementation verification checklist
│   │
│   └── 📄 PROJECT_STRUCTURE.md (THIS FILE)
│       └── Overview of the complete project
│
├── 📄 README.md (existing)
│
└── .gitignore (existing)
```

## 🎯 Key Components Explained

### 1. Backend Component (`ml_app.py`)
**What it does**: Implements the ML model and serves predictions via FastAPI

**Key functions**:
- `train_model()` - Trains LinearRegression on historical data
- `make_predictions()` - Generates future price predictions
- Route handlers for `/predict`, `/batch-predict`, `/model-info`

**Runs on**: Port 5000 (configurable via PORT env var)

**Start**: `python ml_app.py`

### 2. API Proxy (`app/predict.ts`)
**What it does**: Acts as a bridge between frontend and Python backend

**Key features**:
- `POST` request handler forwards to `{ML_BACKEND_URL}/predict`
- `GET` request handler checks backend health
- Error handling for missing backend

**Purpose**: Security, environment configuration, request validation

### 3. Frontend Service (`services/predictionService.ts`)
**What it does**: Provides type-safe API communication from React

**Key exports**:
- `getPricePredictions()` - Main prediction API call
- `checkMLBackendStatus()` - Check if backend is available
- Type interfaces for type safety

**Usage**:
```tsx
import { getPricePredictions } from '@/services/predictionService';
const result = await getPricePredictions([100, 105, 102], 5);
```

### 4. React Component (`components/PricePredictionComponent.tsx`)
**What it does**: Complete UI for price prediction

**Sections**:
- Input panel (left) - Price data entry
- Chart panel (right) - Visualization

**Features**:
- Add/remove price points dynamically
- Adjust future periods (1-20)
- Error messages
- Loading states
- Backend status indicator
- RMSE accuracy display

**Size**: ~9.4 KB, fully self-contained

## 🔄 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                 User Browser (Frontend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   PricePredictionComponent.tsx (React Component)     │  │
│  │                                                      │  │
│  │  - Input: [100, 105, 102, 110, 108, 112]           │  │
│  │  - Future Periods: 5                                │  │
│  │  ────────────────┬─────────────────────             │  │
│  │                  ↓                                   │  │
│  │  ┌──────────────────────────────────────────────┐  │  │
│  │  │ predictionService.ts (TypeScript Service)    │  │  │
│  │  │ - getPricePredictions(prices, periods)       │  │  │
│  │  └────────────────┬─────────────────────────────┘  │  │
│  └───────────────────┼──────────────────────────────────┘  │
│                      │                                      │
│              HTTP POST Request                              │
│              {historical_prices, future_periods}            │
│                      ↓                                      │
├─────────────────────────────────────────────────────────────┤
│           Next.js Server (API Route)                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   app/predict.ts (API Route Handler)                 │  │
│  │   - POST /api/predict                               │  │
│  │   ────────────┬────────────────────                 │  │
│  │               ↓                                      │  │
│  │   Forward to: http://localhost:5000/predict         │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   │                                        │
│         HTTP POST (JSON)                                   │
│                   ↓                                        │
├─────────────────────────────────────────────────────────────┤
│           Python Backend (FastAPI)                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   ml_app.py (FastAPI Server)                         │  │
│  │   - Port 5000                                        │  │
│  │   - POST /predict                                   │  │
│  │   ────────────┬────────────────────                 │  │
│  │               ↓                                      │  │
│  │   ┌──────────────────────────────────────────────┐  │  │
│  │   │ train_model()                                │  │  │
│  │   │ - Create X = [0, 1, 2, 3, 4, 5]            │  │  │
│  │   │ - Create y = [100, 105, 102, 110, 108, 112]│  │  │
│  │   │ - Fit LinearRegression                      │  │  │
│  │   └────────────────┬─────────────────────────────┘  │  │
│  │                    ↓                                 │  │
│  │   ┌──────────────────────────────────────────────┐  │  │
│  │   │ make_predictions()                           │  │  │
│  │   │ - Generate X = [6, 7, 8, 9, 10]            │  │  │
│  │   │ - Predict y = [113.2, 115.4, 117.6, ...]  │  │  │
│  │   │ - Calculate RMSE                           │  │  │
│  │   └────────────────┬─────────────────────────────┘  │  │
│  │                    ↓                                 │  │
│  │   ┌──────────────────────────────────────────────┐  │  │
│  │   │ Response JSON                                │  │  │
│  │   │ {                                            │  │  │
│  │   │   "predicted_prices": [113.2, 115.4, ...],│  │  │
│  │   │   "accuracy_score": 2.1455,                 │  │  │
│  │   │   "model_info": "Linear Regression ..."     │  │  │
│  │   │ }                                            │  │  │
│  │   └────────────────┬─────────────────────────────┘  │  │
│  └───────────────────┼──────────────────────────────────┘  │
│                      │                                     │
│         HTTP 200 + JSON Response                           │
│                      ↓                                     │
├─────────────────────────────────────────────────────────────┤
│           Next.js Server (API Route)                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   app/predict.ts                                     │  │
│  │   - Receive and forward response                     │  │
│  │   ────────────┬────────────────────                 │  │
│  │               ↓                                      │  │
│  │   Return JSON to frontend                           │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   │                                        │
│         HTTP Response (JSON)                               │
│                   ↓                                        │
├─────────────────────────────────────────────────────────────┤
│                 User Browser (Frontend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │   PricePredictionComponent                           │  │
│  │                                                      │  │
│  │   - Update state with predictions                  │  │
│  │   - Set RMSE accuracy score                        │  │
│  │   - Prepare chart data                             │  │
│  │   ────────────┬─────────────────────               │  │
│  │               ↓                                      │  │
│  │   ┌──────────────────────────────────────────────┐  │  │
│  │   │ Recharts LineChart                           │  │  │
│  │   │ - Plot historical prices (solid line)        │  │  │
│  │   │ - Plot predicted prices (dashed line)        │  │  │
│  │   │ - Show tooltips on hover                     │  │  │
│  │   │ - Display legend                             │  │  │
│  │   └──────────────────────────────────────────────┘  │  │
│  │                                                      │  │
│  │   ✅ Display accuracy score (RMSE)                  │  │
│  │   ✅ Show completion state                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│   COMPLETE! User sees price forecast visualization         │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 📦 Dependencies

### Python (ML Backend)
- `fastapi` - Web framework
- `uvicorn` - ASGI server
- `scikit-learn` - ML algorithms
- `numpy` - Numerical computing
- `pandas` - Data manipulation

### Node.js (Frontend)
- `next` - React framework (existing)
- `react` - UI library (existing)
- `recharts` - Chart library (existing)
- `typescript` - Type safety (existing)
- `tailwindcss` - Styling (existing)

## 🚀 Quick Commands

```bash
# Start ML Backend
python ml_app.py

# Start Next.js Frontend
npm run dev

# Test ML Backend directly
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"historical_prices":[100,105,102,110,108],"future_periods":5}'

# View Next.js app
# Open browser to http://localhost:3000
```

## 📊 Stats

| Metric | Value |
|--------|-------|
| Total Files Created | 7 |
| Python Code Lines | ~150 (ml_app.py) |
| TypeScript Code Lines | ~300+ (component + service) |
| Documentation Pages | 5 |
| Supported Prediction Periods | 1-20 |
| Chart Visualization Library | Recharts |
| ML Algorithm | Linear Regression |
| API Framework | FastAPI |
| Frontend Framework | Next.js 13+ (app router) |

---

**Everything is ready! 🎉**

Next step: Follow the QUICK_START.md guide to run the system!
