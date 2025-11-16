# Zepp Golf Score Keeper - Development Guide

## Project Overview
A custom Golf Score Keeper mini program for the Amazfit Balance smartwatch running Zepp 4.0 OS.

### Key Features
- Manual swing count adjustment (solves the chip/putt detection issue)
- Per-hole tracking with manual swing incrementing/decrementing
- Round summary with front 9 and back 9 totals
- Basic accelerometer swing detection capability
- Local storage for round persistence

## Project Structure

```
Zepp_GolfScoreKeeper/
├── app.js                 # Main app entry point
├── app.json              # App configuration
├── package.json          # Project metadata
├── src/
│   ├── pages/
│   │   ├── home.js      # Main home/start screen
│   │   ├── hole-detail.js # Per-hole entry/adjustment UI
│   │   └── round-summary.js # End of round summary
│   └── utils/
│       ├── storage.js    # Local storage persistence
│       └── golfData.js   # Golf-specific calculations
└── assets/              # Images and resources
```

## Development Tasks

- [x] Verify project structure created
- [ ] Customize UI layouts for Amazfit Balance screen (454x454)
- [ ] Implement manual swing adjustment UI (increment/decrement buttons)
- [ ] Test accelerometer-based swing detection
- [ ] Add put vs swing detection logic
- [ ] Create proper styling for AMOLED display
- [ ] Test on actual Amazfit Balance device
- [ ] Build and deploy mini program
- [ ] Add golf course database (optional)
- [ ] Implement statistics tracking

## Next Steps

1. Install Zepp Developer Tools (get from developer.zepp.com)
2. Configure build settings in `vite.config.js`
3. Implement UI templates for each page
4. Test on emulator or device
