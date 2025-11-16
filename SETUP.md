# Getting Started with Zepp OS Development

## Prerequisites

Before you can build and deploy the Golf Score Keeper app, you'll need:

### 1. **Node.js & npm**
   - Download from https://nodejs.org/
   - Recommended: LTS version (v18 or later)
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

### 2. **Zepp Developer Tools**
   - Install globally:
     ```bash
     npm install -g @zeppos/cli
     ```
   - Verify installation:
     ```bash
     zepp-cli --version
     ```

### 3. **Amazfit Balance Device or Emulator**
   - Option A: Physical device with Zepp 4.0 OS
   - Option B: Download Zepp emulator from https://developer.zepp.com/os/home

## Installation & Setup

### Step 1: Install Dependencies
```bash
cd Zepp_GolfScoreKeeper
npm install
```

### Step 2: Verify Build Configuration
```bash
npm run build-info
```

You should see:
```
Golf Score Keeper - Build Info
================================
App Name: Golf Score Keeper
Version: 1.0.0
API Level: 4
Device Support:
  - amazfit_balance: com.amazfit.golfscorekeeper
```

## Development Workflow

### Run in Simulator
```bash
npm run dev
```
This launches the Zepp simulator so you can test the app on your computer.

### Build for Device
```bash
npm run build
```
This compiles the app into a deployable package.

### Deploy to Device
```bash
npm run deploy
```
This installs the app directly on your connected Amazfit Balance.

## Project Files Reference

### Core App Files
- **`app.js`** - Main application lifecycle
- **`app.json`** - App metadata and configuration
- **`package.json`** - Dependencies and scripts

### Pages (User Interface)
- **`src/pages/home.js`** - Main screen with round list
  - `home.xml` - UI layout for home screen
  
- **`src/pages/hole-detail.js`** - Per-hole data entry
  - `hole-detail.xml` - UI layout with swing/putt controls
  
- **`src/pages/round-summary.js`** - Round scorecard view
  - `round-summary.xml` - UI layout for summary

### Utilities
- **`src/utils/storage.js`** - Local data persistence
- **`src/utils/golfData.js`** - Golf scoring calculations

## Understanding the Architecture

### Page Navigation Flow
```
Home Screen
    ↓ (Start New Round)
Hole Detail Screen (Hole 1-18)
    ↓ (Iterate through holes)
Round Summary Screen
    ↓ (Save/Discard)
Back to Home
```

### Data Flow
```
User Input (Buttons)
    ↓
Page Logic (JS)
    ↓
Data Model (golfData.js)
    ↓
Storage (storage.js)
    ↓
Local Device Storage
```

## Key Features Explained

### Manual Swing Adjustment
In `hole-detail.js`, the `incrementSwings()` and `decrementSwings()` functions allow you to:
- Increase swing count when you hit more shots than detected
- Decrease count if the accelerometer over-detected
- Track putts separately to ensure accuracy

### Accelerometer Integration
The `initializeAccelerometer()` function monitors device motion:
- Magnitude > 30 = Likely golf swing
- Provides visual feedback for detected swings
- User can still manually override or confirm

### Local Storage
All rounds are saved locally on your watch using the Zepp Storage API:
- `storage.js` handles save/load operations
- Data persists even if app is closed
- Can review past rounds

## Customization Options

### Adjust Accelerometer Sensitivity
In `src/pages/hole-detail.js`, modify the threshold:
```javascript
// Current: 30 (moderate sensitivity)
// Lower value = more sensitive
// Higher value = less sensitive
if (magnitude > 30) { ... }
```

### Change Par Values
In `src/utils/golfData.js`, modify the default:
```javascript
export const createNewHole = (holeNumber, par = 4) => {
  // Change 4 to your preferred default par
```

### Customize Colors
In the `.xml` files, modify the color values:
- `#4CAF50` = Green (primary)
- `#000` / `#1a1a1a` = Black background
- `#FF6B6B` = Red (danger)

## Troubleshooting

### "Cannot find module '@zos/...'"
- Make sure you ran `npm install` in the project directory
- Check that dependencies are listed in `package.json`

### Device Connection Issues
- Ensure Amazfit Balance is connected to your phone via the Zepp app
- Enable developer mode on your device
- Connect via USB for better stability

### App Won't Load on Device
- Verify the app was built successfully (`npm run build`)
- Check that `appId` in `package.json` matches device expectations
- Try uninstalling and reinstalling the app

### Accelerometer Not Working
- The HmSensor API might not be available on your device
- Check Zepp documentation for sensor availability by device
- You can still use the app in manual mode without accelerometer

## Next Steps

1. ✅ Review the code structure
2. ✅ Understand the data flow
3. ⏳ Build and test in the simulator
4. ⏳ Deploy to your Amazfit Balance
5. ⏳ Test on the golf course!

## Resources

- **Zepp OS Documentation**: https://docs.zepp.com/
- **API Reference**: https://docs.zepp.com/docs/reference/
- **Device Info**: https://docs.zepp.com/docs/reference/related-resources/device-list/
- **Developer Community**: https://github.com/zepp-health/discussions

---

Ready to build? Run `npm run dev` to start the simulator! ⛳
