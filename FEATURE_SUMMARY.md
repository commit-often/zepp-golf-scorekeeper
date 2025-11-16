# Golf Score Keeper - Feature Summary

## 📋 Current Features

### ✅ Core Scoring
- 18-hole round tracking
- Manual swing count adjustment (+/- buttons)
- Separate putt tracking
- Automatic score calculation
- Front 9 and Back 9 summaries

### ✅ Course Management (NEW!)
- GPS-based course detection
- Find courses within 5km
- Local course database
- Pre-loaded hole data (par, handicap, yardage)
- Auto-load course data when starting round

### ✅ Data Persistence
- Local storage on device
- Rounds survive app close
- Review past rounds
- Offline capable

### ✅ Accelerometer Integration (Ready)
- Basic swing detection framework
- User manual override
- Motion magnitude monitoring

---

## 🎨 Project Structure

```
Zepp_GolfScoreKeeper/
├── 📄 Documentation
│   ├── README.md                       # Project overview
│   ├── QUICKSTART.md                   # 5-minute setup
│   ├── SETUP.md                        # Installation guide
│   ├── DEVELOPMENT.md                  # Dev guidelines
│   ├── GOLF_API_GPS_GUIDE.md          # API/GPS research
│   └── GPS_COURSE_IMPLEMENTATION.md   # NEW! Course system guide
│
├── 📱 App Core
│   ├── app.js                          # Entry point
│   ├── app.json                        # Configuration
│   ├── vite.config.js                  # Build config
│   └── package.json                    # Dependencies
│
├── 📄 Pages (User Interface)
│   ├── src/pages/home.js/.xml         # Main screen
│   ├── src/pages/course-select.js/.xml # NEW! Course picker
│   ├── src/pages/hole-detail.js/.xml  # Hole entry (enhanced)
│   └── src/pages/round-summary.js/.xml # Round review
│
└── 🛠️ Utilities
    └── src/utils/
        ├── storage.js                  # Local storage
        ├── golfData.js                 # Golf calculations (enhanced)
        ├── courseDatabase.js           # NEW! Course data
        └── gpsUtils.js                 # NEW! GPS functions
```

---

## 🚀 User Journey

```
┌─────────────────────────────────────────────────────┐
│  HOME SCREEN                                        │
│  • "New Round" → Course Selection                   │
│  • View Past Rounds                                 │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│  COURSE SELECTION (NEW!)                            │
│  • Option 1: "📍 Find Nearby Courses" (GPS)        │
│  • Option 2: "Browse All Courses" (No GPS)         │
│  • Select a course                                  │
└──────────────────┬──────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────────┐
│  HOLE ENTRY SCREEN (1-18)                          │
│  • Shows Course Par (Not Just Default)              │
│  • Shows Hole Handicap                              │
│  • Swings: ➖ [Counter] ➕                          │
│  • Putts:  ➖ [Counter] ➕                          │
│  • Total Score (auto-calculated)                    │
│  • Next → / ← Back / Finish Round                   │
└──────────────────┬──────────────────────────────────┘
                   ↓ (All 18 holes)
┌─────────────────────────────────────────────────────┐
│  ROUND SUMMARY                                      │
│  • Course Name: [From Selection]                    │
│  • Front 9: [Total]                                 │
│  • Back 9: [Total]                                  │
│  • Total: [Score] ([+/- vs Par])                   │
│  • Save or Discard                                  │
└─────────────────────────────────────────────────────┘
```

---

## 🌍 GPS & Course System

### FREE Approach (Recommended)

**Primary Source**: OpenStreetMap
- ✅ Completely free
- ✅ Global coverage
- ✅ Can query from Zepp app
- ⚠️ Data quality varies by region

**Secondary Source**: Local Database
- ✅ Complete control
- ✅ Detailed hole-by-hole data
- ⚠️ Requires manual maintenance

**How It Works**:
1. User taps "Find Nearby Courses"
2. GPS gets location (~20 seconds)
3. App searches nearby courses (5km radius)
4. User picks course
5. Course data loads (par, handicap, yardage)

### Paid Alternative (Not Included)

**SportsFirst Golf Course API**
- Comprehensive global database
- Real-time tournament data
- Contact for pricing (commercial)
- https://www.sportsfirst.net/sportsapi/golf-course-api

---

## 📊 Data Model

### One Round Stores
```javascript
{
  id: 1234567890,
  courseName: "Torrey Pines Golf Club",
  courseId: "local_torrey_pines",
  courseLocation: { lat: 32.9150, lon: -117.2477 },
  holes: [
    {
      holeNumber: 1,
      par: 4,              // From course
      handicap: 12,        // From course
      length: 418,         // From course
      swingCount: 4,       // User input
      putts: 2,            // User input
      score: 6,            // Calculated
      manuallyAdjusted: true
    },
    // ... 18 holes
  ],
  totalStrokes: 82,
  totalScore: +10,
  totalPar: 72,
  date: "2024-11-16T14:30:00",
  active: false
}
```

### Course Database Entry
```javascript
{
  id: "local_torrey_pines",
  name: "Torrey Pines Golf Club",
  location: { lat: 32.9150, lon: -117.2477 },
  holes: [
    { number: 1, par: 4, handicap: 12, length: 418 },
    { number: 2, par: 4, handicap: 8, length: 528 },
    // ... 18 holes
  ]
}
```

---

## 🛠️ Key Functions

### GPS Functions
```javascript
import { isGPSAvailable } from './utils/gpsUtils'
import { getLocationOnce } from './utils/gpsUtils'

// Check if GPS available
if (isGPSAvailable()) { ... }

// Get one location (with timeout)
const loc = await getLocationOnce(20000)
console.log(loc.latitude, loc.longitude)
```

### Course Functions
```javascript
import { findNearbyCourses } from './utils/courseDatabase'
import { getCourseData } from './utils/courseDatabase'

// Find courses near user
const nearby = findNearbyCourses(lat, lon, 5)

// Get course data
const course = getCourseData('local_torrey_pines')
```

### Golf Math Functions
```javascript
import { calculateRoundTotals } from './utils/golfData'
import { getNineHoleStats } from './utils/golfData'
import { getScoreFormatted } from './utils/golfData'

// Calculate totals
const { totalStrokes, totalScore, totalPar } = calculateRoundTotals(holes)

// Get 9-hole stats
const front9 = getNineHoleStats(holes, 0, 9)
const back9 = getNineHoleStats(holes, 9, 18)

// Format score for display
const scoreStr = getScoreFormatted(+3)  // Returns "+3"
```

---

## 📱 Device Compatibility

### Amazfit Balance Features
- ✅ GPS (can detect courses)
- ✅ 454x454 AMOLED screen (optimized)
- ✅ Accelerometer (swing detection ready)
- ✅ Local storage (round persistence)
- ✅ Zepp 4.0 OS support

### API Level
- Current: API Level 4
- Min: API Level 3.0
- Max: Supports 4.2

---

## 🎯 What's Solved

### Original Problem: Native Golf Swing Doesn't Detect Everything
- ❌ Misses chip shots
- ❌ Misses putts
- ❌ Inaccurate stroke count

### Your Solution: Manual Adjustment
- ✅ Review detected swings
- ✅ Manually +/- swings per hole
- ✅ Separate putt counter
- ✅ Accurate final score

### New Solution: Course-Aware Scoring
- ✅ Load course par/handicap
- ✅ Track against expected score
- ✅ Competitive golf tracking
- ✅ Better post-round analysis

---

## 📈 Performance

### Storage
- One round: ~2-3KB
- 1000 rounds: ~2-3MB (fits on device)
- Local storage preserved on app close

### Battery
- Idle: Minimal drain
- GPS active: ~5-10% per minute
- **Best practice**: Only request GPS on-demand

### Display
- Optimized for 454x454 AMOLED
- Black backgrounds (AMOLED efficient)
- Green highlights (#4CAF50)
- Fast UI updates

---

## 🔒 Privacy & Data

- ✅ All data stored locally on device
- ✅ No cloud sync (no data transfer)
- ✅ GPS only queried on demand
- ✅ No third-party tracking
- ✅ Fully offline capable (after course load)

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview & quick start |
| `QUICKSTART.md` | 5-minute setup guide |
| `SETUP.md` | Full installation & configuration |
| `DEVELOPMENT.md` | Contributing & customization |
| `GOLF_API_GPS_GUIDE.md` | GPS/API research & comparison |
| `GPS_COURSE_IMPLEMENTATION.md` | Deep dive into course system |

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Run in simulator
npm run dev

# Build for device
npm run build

# Deploy to device
npm run deploy
```

---

## 📝 Adding Your First Course

1. Find course coordinates (Google Maps)
2. Find par and handicaps (course scorecard)
3. Edit `src/utils/courseDatabase.js`
4. Add 18-hole entry
5. Test in simulator
6. Deploy to device

See `GPS_COURSE_IMPLEMENTATION.md` for detailed example.

---

## 🎓 Next Steps

1. **Immediate**: Add your favorite courses to database
2. **Short-term**: Test GPS on Amazfit Balance
3. **Medium-term**: Add shot distance tracking
4. **Long-term**: Cloud sync, statistics, multiplayer

---

## 💡 Pro Tips

- GPS works better outdoors with clear sky
- Add 5-10 favorite courses first
- Test features in simulator before device
- Use course spreadsheet for data entry
- Share your courses with other users!

---

## ❓ FAQ

**Q: Will this work without GPS?**
A: Yes! Use the course list. GPS is optional.

**Q: How often should I update courses?**
A: Only if par changes. Rarely needed.

**Q: Can I share courses with friends?**
A: Yes! Export/import feature possible (future).

**Q: How much battery does GPS use?**
A: ~5-10% per minute. Only request when needed.

**Q: Will this replace the native Golf Swing workout?**
A: No, this is a separate app. You can use both.

---

## 🤝 Support

- Check docs in project root
- See SETUP.md for troubleshooting
- Visit https://docs.zepp.com/ for Zepp OS help
- Check GitHub for community samples

---

**Your custom Golf Score Keeper is ready to go!** ⛳

Enjoy accurate golf scoring with course-aware tracking!
