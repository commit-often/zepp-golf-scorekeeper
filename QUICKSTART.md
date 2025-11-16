# Quick Start Guide - Golf Score Keeper

## ⚡ 5-Minute Setup

### 1. Install Requirements
```bash
# Install Node.js from https://nodejs.org/
# Then install Zepp CLI globally
npm install -g @zeppos/cli
```

### 2. Install Project Dependencies
```bash
cd Zepp_GolfScoreKeeper
npm install
```

### 3. Start Development
```bash
npm run dev
```
Opens the simulator at http://localhost:8080

## 📱 App Flow

### Home Screen
- Shows active and completed rounds
- **"New Round"** button starts 18-hole game

### Hole Entry Screen (Holes 1-18)
Shows for each hole:
- **Hole Number** and **Par**
- **Swings** - Use ➖/➕ buttons to adjust (fairway shots)
- **Putts** - Separate putt counter
- **Total** - Automatic calculation (Swings + Putts)

Features:
- ➖/➕ buttons to correct swing count
- Green when accelerometer detects motion
- Manual override always available

Navigation:
- **← Back** - Go to previous hole
- **Next →** - Go to next hole
- **Finish Round** - Jump to summary (from any hole)

### Round Summary Screen
- **Front 9 & Back 9** breakdown
- **Total Score** with +/- vs par
- Individual hole scores by tapping
- **Save & Exit** - Keep round, back to home
- **Discard** - Delete round (with confirmation)

## 🎯 Core Problem Solved

**Issue**: Native Golf Swing doesn't detect chips and putts

**Solution**: This app lets you:
1. Track all swings on green approach
2. Adjust chip shots manually
3. Count putts separately
4. Get accurate hole scores

**Example**: Par 4 hole
- Swing detected: Drive + Iron = 2 ✓
- Swing detected: Chip shot? ✗ (add manually) → 3
- Enter putts: 2 putts manually → Final score: 5 (+1)

## 💾 Data Storage

- All rounds saved locally on watch
- Survives app close/reopen
- You can review past rounds anytime
- No cloud sync (local only)

## 🔧 Customization

### Change Accelerometer Sensitivity
Edit `src/pages/hole-detail.js` (line 53):
```javascript
// Lower = more sensitive
// Higher = less sensitive
if (magnitude > 30) { ... }
```

### Change Color Scheme
Edit `.xml` files:
- `#4CAF50` = Green → Change to your color
- `#000` = Black background
- `#FF6B6B` = Red buttons

### Add Par 3/5 Courses
Edit `src/utils/golfData.js`:
```javascript
const course = {
  holes: [
    { number: 1, par: 4 },
    { number: 2, par: 3 },  // Par 3
    { number: 3, par: 5 },  // Par 5
    // ... etc
  ]
}
```

## 📊 Data Structure

One round stores:
```
{
  id: 1234567890,           // Timestamp ID
  courseName: "My Course",
  date: "2024-11-16T...",
  holes: [
    {
      holeNumber: 1,
      par: 4,
      swingCount: 4,        // Your inputs
      putts: 2,             // Your inputs
      score: 6              // Auto-calculated
    },
    // ... 18 holes
  ],
  totalStrokes: 82,         // Sum of all
  totalScore: +10           // vs par
}
```

## 🚀 Deploy to Device

### Prerequisites
- Amazfit Balance connected to Zepp app on phone
- Device with developer mode enabled
- USB connection or wireless pairing

### Deploy Command
```bash
npm run deploy
```

Device will show app installation, then you can launch it from the mini app list.

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| App won't start | Run `npm install` again |
| "Module not found" | Check `package.json` dependencies |
| Simulator won't open | Port 8080 in use? Try `npm run dev` again |
| Device not found | Ensure Zepp app connection + USB enabled |
| Accelerometer silent | Not all devices support sensors; manual mode still works |
| Data not saving | Check browser console for errors in `npm run dev` |

## 📚 Full Documentation

- **SETUP.md** - Detailed installation & configuration
- **DEVELOPMENT.md** - Adding features & customization
- **README.md** - Feature overview & APIs
- **Zepp Docs**: https://docs.zepp.com/

## 🎓 Next Steps

1. ✅ Run `npm run dev` and explore simulator
2. ✅ Read SETUP.md for detailed configuration
3. ✅ Build: `npm run build`
4. ✅ Deploy: `npm run deploy` (to device)
5. ✅ Test on actual golf course!

---

**Enjoy your custom golf score keeper!** ⛳

Need help? Check the documentation files or visit https://docs.zepp.com/
