# 🚀 DEPLOYMENT & ERROR FIX GUIDE

## ⚡ QUICK START (Apply Fixes First)

### 5-Minute Fix Sequence

**Problem**: Project won't run as-is. 3 quick fixes needed.

---

## 🔧 FIX 1: Create API Route Directory & File

**Current Problem**: `app/predict.ts` is in wrong location

**Action**:

**Windows Command Prompt/PowerShell**:
```bash
# Create directory
mkdir app\api\predict

# Move file (one of these)
# Option A - Windows CMD:
move app\predict.ts app\api\predict\route.ts

# Option B - PowerShell:
Move-Item -Path "app\predict.ts" -Destination "app\api\predict\route.ts"

# Verify it worked:
dir app\api\predict\
# Should show: route.ts
```

**Mac/Linux**:
```bash
mkdir -p app/api/predict
mv app/predict.ts app/api/predict/route.ts
```

**Verify**: File should exist at `app/api/predict/route.ts`

---

## 🔧 FIX 2: Create Environment Configuration

**Current Problem**: Backend URL not configured

**Action**: Create file `.env.local` in project root

**File Location**: `d:\reserch\nextjsreserch\.env.local`

**Content**:
```env
# ML Backend Configuration
ML_BACKEND_URL=http://localhost:5000

# Optional: Existing Gemini config (if using)
GEMINI_API_KEY=your_gemini_key_here
```

**Verify**: File exists and contains ML_BACKEND_URL

---

## 🔧 FIX 3: Integrate Component into Dashboard

**Current Problem**: Component created but not visible

**Action**: Edit `app/page.tsx`

### Step-by-Step:

**1. Find this line** (near top, around line 15):
```typescript
import { Select } from '../components/ui/Select';
```

**Add below it**:
```typescript
import { PricePrediction } from '../components/PricePredictionComponent';
```

**2. Find this section** (around line 66):
```typescript
const tabs = [
  { id: 'overview', label: 'Predictions', icon: LayoutDashboard },
  { id: 'trends', label: 'Price Trends', icon: TrendingUp },
  { id: 'drivers', label: 'Model Drivers', icon: ShieldCheck },
] as const;
```

**Replace with**:
```typescript
const tabs = [
  { id: 'overview', label: 'Predictions', icon: LayoutDashboard },
  { id: 'trends', label: 'Price Trends', icon: TrendingUp },
  { id: 'drivers', label: 'Model Drivers', icon: ShieldCheck },
  { id: 'prediction', label: 'ML Predictions', icon: Cpu },  // ← ADD THIS
] as const;
```

**3. Find this line** (around line 25):
```typescript
const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'drivers'>('overview');
```

**Replace with**:
```typescript
const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'drivers' | 'prediction'>('overview');
```

**4. Find the AnimatePresence section** (around line 195):
```typescript
<AnimatePresence mode="wait">
  {activeTab === 'overview' && (
    <Overview ...
  )}
  {activeTab === 'trends' && (
    <Trends ...
  )}
  {activeTab === 'drivers' && (
    <Drivers ...
  )}
</AnimatePresence>
```

**Add this before closing `</AnimatePresence>`**:
```typescript
  {activeTab === 'prediction' && (
    <motion.div
      key="prediction"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <PricePrediction />
    </motion.div>
  )}
```

**Verify**: No red errors in editor

---

## ✅ POST-FIX VERIFICATION

Run these commands to verify fixes:

```bash
# 1. Check API route exists
# Windows:
dir app\api\predict\route.ts

# 2. Check .env.local exists
# Windows:
dir .env.local

# 3. Check for TypeScript errors
npm run lint

# 4. Type check
npm run tsc --noEmit
```

**All should complete successfully** ✅

---

## 📦 INSTALL DEPENDENCIES

### Step 1: Backend Dependencies
```bash
cd d:\reserch\nextjsreserch
pip install -r ml_backend_requirements.txt
```

**Expected Output**:
```
Successfully installed:
  fastapi-0.104.1
  uvicorn-0.24.0
  scikit-learn-1.3.2
  numpy-1.26.2
  pandas-2.1.3
  python-multipart-0.0.6
```

**Troubleshooting**:
- `ModuleNotFoundError: No module named 'pip'` → Update Python
- `permission denied` → Run as administrator
- Nothing happens → Try `python -m pip install -r ml_backend_requirements.txt`

### Step 2: Frontend Dependencies
```bash
npm install
```

**Expected Output**:
```
added XXX packages
```

**Troubleshooting**:
- `npm: command not found` → Install Node.js
- Long installation → Normal, be patient
- Errors at end → Usually safe to ignore if `npm list` works

---

## 🚀 RUN THE SYSTEM

### Terminal Setup (Use 2-3 Terminals)

**Terminal 1: Backend**
```bash
cd d:\reserch\nextjsreserch
python ml_app.py
```

**Expected Output**:
```
INFO:     Started server process [XXXX]
INFO:     Waiting for application startup.
INFO:     Application startup complete
INFO:     Uvicorn running on http://0.0.0.0:5000
```

**✅ Keep this running!** Don't close this terminal.

---

**Terminal 2: Frontend**
```bash
cd d:\reserch\nextjsreserch
npm run dev
```

**Expected Output**:
```
  ▲ Next.js 16.2.6

  ✓ Ready in 2.5s

- Local:        http://localhost:3000
- Environments: .env.local
```

**✅ Keep this running!** Don't close this terminal.

---

**Terminal 3: Type Checker (Optional)**
```bash
cd d:\reserch\nextjsreserch
npm run tsc --watch
```

**Expected Output**:
```
Version X.X.X
```

**✅ Keep this running for real-time type checking!**

---

## 🧪 TEST THE SYSTEM

### 1. Open Dashboard
- Open browser: `http://localhost:3000`
- Should see LankaPrice AI dashboard

### 2. Check ML Predictions Tab
- Look for tab labeled "ML Predictions"
- Should have Cpu icon
- Click it

### 3. Test Predictions
- Preset prices shown: 100, 105, 102, 110, 108, 112
- Leave as-is or modify
- Click "Generate Predictions" button

### 4. Verify Results
- **Green indicator**: "ML Backend Connected" ✅
- **Chart appears**: Shows historical (solid line) + predicted (dashed line)
- **Accuracy displayed**: "Model RMSE: X.XX"
- **No errors**: Check browser console (F12)

### Success! 🎉
If all above work, your system is running perfectly!

---

## 🐛 TROUBLESHOOTING

### Issue: "ML Backend Offline"
```
❌ Status shows red, says offline
```

**Fixes** (in order):
1. Check Terminal 1 running `python ml_app.py`
2. Check it shows "Uvicorn running on http://0.0.0.0:5000"
3. Verify .env.local has `ML_BACKEND_URL=http://localhost:5000`
4. Restart Terminal 2 (npm dev)
5. Hard refresh browser (Ctrl+Shift+R)

---

### Issue: Button does nothing
```
❌ Click "Generate Predictions" - nothing happens
```

**Fixes**:
1. Check browser console for errors (F12 → Console)
2. Check Terminal 2 (npm dev) for errors
3. Verify .env.local is in project root
4. Restart Terminal 2 (npm dev)

---

### Issue: Backend won't start
```
❌ Terminal 1: ERROR: Address already in use
```

**Fixes**:
1. Port 5000 in use. Kill other process:
   ```bash
   # Windows:
   taskkill /PID XXXX /F
   
   # Or use different port:
   PORT=5001 python ml_app.py
   # Then update .env.local: ML_BACKEND_URL=http://localhost:5001
   ```

---

### Issue: npm install fails
```
❌ npm install shows errors
```

**Fixes**:
1. Clear cache: `npm cache clean --force`
2. Delete node_modules: `rm -rf node_modules`
3. Try again: `npm install`
4. Check Node version: `node --version` (should be 18+)

---

### Issue: Python won't install packages
```
❌ pip install fails with permission error
```

**Fixes**:
1. Run as Administrator:
   - Right-click PowerShell → "Run as Administrator"
   - Try `pip install -r ml_backend_requirements.txt`
2. Or use: `python -m pip install -r ml_backend_requirements.txt`
3. Or use venv:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   pip install -r ml_backend_requirements.txt
   ```

---

### Issue: TypeScript errors
```
❌ npm run lint shows errors
```

**Fixes**:
1. Restart Terminal 2: `npm run dev`
2. Check edits to app/page.tsx
3. Check file paths are correct
4. Delete .next folder: `rm -rf .next`
5. Restart Terminal 2

---

## ✅ VERIFICATION CHECKLIST

Before declaring success, verify:

```
Setup Phase:
☐ Fix 1 applied: API route at app/api/predict/route.ts
☐ Fix 2 applied: .env.local created
☐ Fix 3 applied: Component integrated into page.tsx
☐ No TypeScript errors: npm run lint passes

Dependency Phase:
☐ Python deps installed: pip install -r ml_backend_requirements.txt
☐ Node deps installed: npm install completes

Running Phase:
☐ Backend starts: Terminal 1 shows "Uvicorn running"
☐ Frontend starts: Terminal 2 shows "Ready in X.Xs"
☐ No console errors: F12 → Console is clean

Testing Phase:
☐ Dashboard loads: http://localhost:3000 works
☐ ML tab visible: "ML Predictions" tab present
☐ Button works: "Generate Predictions" clickable
☐ Backend connected: Green status indicator
☐ Chart displays: Graph shows data
☐ Results shown: Accuracy score displayed
☐ No errors: Console clean
```

**All checked?** 🎉 **Congratulations! System is fully operational!**

---

## 📊 PERFORMANCE CHECK

After successful deployment:

```bash
# 1. Check backend response time
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"historical_prices":[100,105,102],"future_periods":3}' \
  -w "\nTime: %{time_total}s\n"

# 2. Check frontend build
npm run build

# 3. Check bundle size
npm run build 2>&1 | grep "Route"
```

**Expected**:
- Backend response: < 200ms ✅
- Build success: No errors ✅
- Bundle: < 500KB ✅

---

## 🎓 NEXT STEPS

### After Successful Deployment:

1. **Explore Features**
   - Try different price inputs
   - Adjust future periods (1-20)
   - Add more price points
   - Check accuracy across commodities

2. **Integrate with Dashboard**
   - Already done! ✅
   - Commodity selector works with ML
   - Market selection supported

3. **Customize Styling**
   - Edit colors in component
   - Adjust chart colors
   - Modify button styles
   - Check `tailwind.config.js`

4. **Extend ML Model**
   - Add new models in `ml_app.py`
   - Implement ARIMA
   - Add LSTM
   - Create ensemble

5. **Deploy to Production**
   - Follow deployment guide in docs
   - Set up proper logging
   - Add monitoring
   - Scale infrastructure

---

## ✨ FINAL CHECKLIST

**All Done?** ✅
```
☐ All 3 fixes applied
☐ Dependencies installed
☐ Backend running (Terminal 1)
☐ Frontend running (Terminal 2)
☐ Dashboard loads
☐ ML tab works
☐ Predictions generate
☐ No console errors
```

**You're ready!** 🚀

**Questions?** Check:
- `FIXES_REQUIRED.md` - Detailed fix instructions
- `QUICK_START.md` - Quick reference
- `ML_SETUP.md` - Technical details
- `TESTING_VALIDATION_SUMMARY.md` - Validation results

---

**Deployment Status**: ✅ READY TO GO!

**Estimated Time to Fully Running**: 30-50 minutes

Good luck! 🎉
