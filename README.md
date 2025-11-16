# Golf Score Keeper - Zepp OS Mini Program

A custom golf score tracking application for the Amazfit Balance smartwatch.

## Problem It Solves

The native Golf Swing workout on Amazfit Balance doesn't reliably detect all swings, particularly:
- **Chip shots** (shorter approach shots)
- **Putting** (short-distance strokes on the green)

This mini program allows you to manually adjust the swing count and putt count at the end of each hole to ensure accurate scoring.

## Features

### ✅ Current Implementation
- **18-hole round tracking** with per-hole breakdown
- **Manual swing adjustment** - Increment/decrement buttons for each hole
- **Putt tracking** - Separate tracking for putts
- **Score calculation** - Automatic total score based on swings + putts
- **Local storage** - Persist rounds locally on the watch
- **Round summary** - View front 9 and back 9 totals
- **Basic accelerometer** - Ready for swing detection (in development)

### 🔄 Workflow

1. **Start New Round** - From home screen, begin a new 18-hole round
2. **Enter Hole Data** - For each hole:
   - View suggested swing count from accelerometer
   - Use **+** and **-** buttons to manually adjust swings
   - Track putts separately
3. **Review & Adjust** - After each hole, navigate to next hole or go back
4. **Round Summary** - View complete scorecard with totals
5. **Save/Discard** - Keep the round or discard it

## Technical Details

### Architecture
- **Framework**: Zepp OS Mini Program (JavaScript)
- **Target Device**: Amazfit Balance
- **Screen**: 454x454 AMOLED
- **Storage**: LocalStorage API
- **Sensors**: Accelerometer (for swing detection)

### Data Structure
```javascript
{
  id: timestamp,
  courseName: "My Course",
  date: "2024-11-16T...",
  holes: [
    {
      holeNumber: 1,
      par: 4,
      swingCount: 5,      // Fairway hits
      putts: 2,           // Green putts
      score: 7,           // Total (swings + putts)
      manuallyAdjusted: true
    },
    // ... 18 holes total
  ],
  totalStrokes: 82,
  totalScore: +10
}
```

## Development & Build

### Prerequisites
- Node.js and npm
- Zepp Developer Tools (`npm install -g zepp-cli`)
- Amazfit Balance or emulator

### Setup
```bash
cd Zepp_GolfScoreKeeper
npm install
```

### Build
```bash
npm run build
```

### Deploy to Device
```bash
npm run deploy
```

### Emulator Testing
Use the Zepp Developer Tools emulator for testing on your computer.

## Future Enhancements

- [ ] Improved accelerometer-based swing detection with ML
- [ ] GIS/GPS integration for shot distance tracking
- [ ] Course database with accurate par and handicap data
- [ ] Scoring statistics and analytics
- [ ] Handicap index calculation
- [ ] Multiple player support
- [ ] Cloud sync for backup
- [ ] Watch face integration
- [ ] Real-time fairway finder

## API References

- [Zepp OS Documentation](https://docs.zepp.com/)
- [Zepp API Reference](https://docs.zepp.com/docs/reference/)
- [Mini Program Development](https://docs.zepp.com/docs/guides/quick-start/)

## License

MIT

## Support

For issues with the app:
1. Check Zepp Developer Community: https://github.com/zepp-health/discussions
2. Review the official documentation: https://docs.zepp.com/
3. Test on the Zepp emulator first

---

**Note**: This is a custom mini program. It's separate from the native Amazfit Balance golf workout and must be manually installed on your device through the Zepp app.
