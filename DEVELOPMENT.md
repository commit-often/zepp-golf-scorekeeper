# Development Guidelines

## Code Style & Standards

### JavaScript
- Use ES6+ features (const/let, arrow functions, destructuring)
- Keep functions focused and under 50 lines when possible
- Use descriptive variable names
- Comment complex logic

### UI Components (XML)
- Use semantic class names
- Group related styles together
- Use flexbox for responsive layouts
- Assume 454x454 screen for Amazfit Balance

### Data Structure
- Keep data models flat (avoid deep nesting)
- Use meaningful property names
- Document data structure with comments

## Adding New Features

### Example: Add Handicap Tracking

1. **Update Data Model** (`golfData.js`)
```javascript
export const createNewHole = (holeNumber, par = 4, hcp = 18) => {
  return {
    holeNumber,
    par,
    hcp,  // Add handicap
    swingCount: 0,
    putts: 0,
    // ... rest of properties
  }
}
```

2. **Update UI** (`hole-detail.xml`)
```xml
<div class="score-item">
  <text class="label">HCP</text>
  <text class="score-value" id="hcpValue">18</text>
</div>
```

3. **Update Page Logic** (`hole-detail.js`)
```javascript
onInit() {
  // ... existing code
  // Add HCP display update
}
```

4. **Update Summary** (`round-summary.js`)
- Display handicap index on scorecard
- Calculate match play if needed

### Example: Add Shot Location Tracking

1. Create new utility: `src/utils/shotTracking.js`
2. Use device coordinates to track shot positions
3. Display shot map in summary view
4. Store with hole data

## Sensor Integration

### Currently Used
- **Accelerometer** - Swing detection

### Available in Zepp OS
- **Accelerometer** - Gravity + motion
- **Gyroscope** - Rotation data
- **GPS** - Location (if supported)
- **Heart Rate** - Fitness metrics

### Example: Add GPS Support
```javascript
import { HmSensor } from '@zos/sensor'

const gps = HmSensor.createSensor(HmSensor.id.GPS)
gps.onChange = (location) => {
  console.log('Lat:', location.lat, 'Lon:', location.lon)
}
```

## Storage Limits

### Zepp OS Constraints
- Local storage is limited (typically 1-5MB)
- Each round stores ~2-3KB of data
- Safe to store 500-1000 rounds per device

### Optimization Tips
- Archive old rounds periodically
- Compress data before storage
- Remove unnecessary properties
- Consider cloud sync for large datasets

## Testing

### Manual Testing Checklist
- [ ] Start new round
- [ ] Navigate through all 18 holes
- [ ] Test increment/decrement on each hole
- [ ] Verify total score calculation
- [ ] Check storage persistence (close/reopen app)
- [ ] View round summary
- [ ] Save and discard functionality
- [ ] Accelerometer detection (if available)

### Testing on Device vs Simulator
- **Simulator**: Faster development, no sensors
- **Device**: Real sensors, accurate testing
- Always test final build on device before deployment

## Performance Considerations

### Optimization Tips
1. **Lazy Load Data** - Only load current round/hole
2. **Minimize Re-renders** - Call `invalidate()` only when needed
3. **Batch Storage Operations** - Save at logical points
4. **Compress Data** - Use shorter property names if needed

### Memory Management
- Clear old sensor callbacks in `onDestroy()`
- Release resources when switching pages
- Avoid storing unnecessary data

## Debugging

### Enable Logging
```javascript
// Add to any page
onInit() {
  console.log('Page initialized with params:', this.getParams())
}
```

### Verify Data Flow
```javascript
// Check storage contents
import { loadAllRounds } from '../utils/storage'
console.log('Stored rounds:', loadAllRounds())
```

### Common Issues
- **Page doesn't load**: Check `router.push()` page path
- **Data not saving**: Verify `updateRound()` is called
- **UI not updating**: Ensure `invalidate()` is called
- **Accelerometer silent**: Check sensor availability for device

## Version Management

Current: **1.0.0**

### Versioning Scheme
- **Major (X.0.0)**: Breaking changes
- **Minor (1.X.0)**: New features
- **Patch (1.0.X)**: Bug fixes

Update in both `package.json` and `app.json` when releasing.

---

Need help? Check the README.md or SETUP.md files!
