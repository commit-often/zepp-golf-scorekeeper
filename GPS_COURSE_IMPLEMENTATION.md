# GPS & Course Selection Implementation Guide

## 🎯 What's New

Your Golf Score Keeper app now has:
- ✅ **GPS Location Detection** - Find your current location
- ✅ **Nearby Course Detection** - Find courses within 5km
- ✅ **Course Database** - Pre-loaded golf courses with detailed hole data
- ✅ **Course Selection Screen** - Easy UI to pick a course
- ✅ **Auto-load Course Data** - Par, handicap, and yardage per hole

## 📁 New Files Added

### Utilities
- **`src/utils/gpsUtils.js`** - GPS sensor handling and location services
- **`src/utils/courseDatabase.js`** - Golf course database with hole-by-hole data

### Pages
- **`src/pages/course-select.js`** - Course selection logic
- **`src/pages/course-select.xml`** - Course selection UI

## 🚀 New Workflow

```
Home Screen
    ↓ (New Round)
Course Selection Screen
    ↓ (GPS Find Nearby / Browse All)
Pick a Course
    ↓
Course Data Loads
    ↓
Hole 1 Entry Screen (with course par/handicap)
    ↓ (... play 18 holes ...)
Round Summary
    ↓
Back to Home
```

## 🌍 GPS Features Explained

### Feature 1: Find Nearby Courses
```javascript
// User taps "Find Nearby Courses" button
await getLocationOnce(20000)  // Get GPS location (20 sec timeout)
                               ↓
findNearbyCourses(lat, lon, 5) // Find courses within 5km
                               ↓
Display list of nearby courses
```

**Pros**:
- User sees courses actually near them
- Accurate distance calculations
- Limited to realistic options

**Cons**:
- Requires GPS hardware
- Takes 10-30 seconds to lock
- Drains battery quickly
- May not work indoors

### Feature 2: Browse All Courses
```javascript
// User can always view full database
getAllCourses()  // Returns all available courses
                 ↓
Display with distance to each (if GPS available)
                 ↓
User picks any course
```

**Pros**:
- Works even without GPS
- Instant (no GPS wait)
- Great for planning
- Course always available

**Cons**:
- Shows courses far away
- User must know course name

## 💾 Course Database Structure

### Location: `src/utils/courseDatabase.js`

```javascript
coursesDatabase = {
  'local_torrey_pines': {
    id: 'local_torrey_pines',
    name: 'Torrey Pines Golf Club',
    location: { lat: 32.9150, lon: -117.2477 },
    holes: [
      { 
        number: 1, 
        par: 4, 
        handicap: 12,    // 1=hardest, 18=easiest
        length: 418      // yardage
      },
      // ... 18 holes total
    ]
  },
  'local_cypress_point': { ... }
}
```

### Adding New Courses

Edit `src/utils/courseDatabase.js`:

```javascript
export const coursesDatabase = {
  // ... existing courses ...
  'local_my_course': {
    id: 'local_my_course',
    name: 'My Local Course',
    location: { 
      lat: 40.7128,    // Your course latitude
      lon: -74.0060    // Your course longitude
    },
    holes: [
      { number: 1, par: 4, handicap: 12, length: 418 },
      { number: 2, par: 3, handicap: 18, length: 155 },
      // ... add all 18 holes
    ]
  }
}
```

**How to find course coordinates**:
1. Go to Google Maps
2. Search for your course
3. Right-click on course location
4. Copy the latitude/longitude

**How to find handicaps**:
- Check course scorecard (physical or online)
- HCP 1 = hardest hole on course
- HCP 18 = easiest hole on course
- Visit USGA.org for official ratings

## 🔍 GPS Utilities Reference

### Checking GPS Availability
```javascript
import { isGPSAvailable } from '../utils/gpsUtils'

if (isGPSAvailable()) {
  console.log('GPS is available on this device')
} else {
  console.log('GPS not available - use course list only')
}
```

### Getting Single Location
```javascript
import { getLocationOnce } from '../utils/gpsUtils'

try {
  const location = await getLocationOnce(20000) // 20 sec timeout
  console.log(`Location: ${location.latitude}, ${location.longitude}`)
  console.log(`Accuracy: ±${location.accuracy}m`)
} catch (error) {
  console.error('GPS failed:', error.message)
}
```

### Continuous GPS Tracking (for future features)
```javascript
import { initializeGPS, startGPS, stopGPS } from '../utils/gpsUtils'

const handleLocationUpdate = (location) => {
  console.log('New location:', location)
  // Update UI with live location
}

// Start
const gps = initializeGPS(handleLocationUpdate)
startGPS()

// Stop (to save battery)
stopGPS()
```

## 🏌️ Course Database Functions

### Find Nearby Courses
```javascript
import { findNearbyCourses } from '../utils/courseDatabase'

const nearbyCourses = findNearbyCourses(
  40.7128,  // latitude
  -74.0060, // longitude
  5         // radius in km (default: 5)
)

// Result:
// [
//   { id, name, location, distance: 0.2 },
//   { id, name, location, distance: 0.5 },
//   ...
// ]
```

### Get Course Details
```javascript
import { getCourseData } from '../utils/courseDatabase'

const course = getCourseData('local_torrey_pines')

console.log(course.name)        // "Torrey Pines Golf Club"
console.log(course.holes[0])    // { number: 1, par: 4, handicap: 12, length: 418 }
```

### Calculate Course Par
```javascript
import { calculateCoursePars } from '../utils/courseDatabase'

const course = getCourseData('local_torrey_pines')
const pars = calculateCoursePars(course)

console.log(pars.front9)  // 36
console.log(pars.back9)   // 36
console.log(pars.total)   // 72
```

## 🎮 Using Course Selection Page

### How It Works

1. **User starts new round**
   ```
   Home → "New Round" button
   ```

2. **Course selection page opens**
   ```
   Shows two options:
   - "📍 Find Nearby Courses" (GPS button)
   - List of all courses in database
   ```

3. **User finds courses**
   ```
   Option A: Tap GPS button
            ↓
            App gets location
            ↓
            Shows nearby courses
   
   Option B: Scroll and pick from list
            ↓
            No GPS needed
   ```

4. **User selects course**
   ```
   Course selected
       ↓
   Course data loads
   (Par, handicap, yardage for all holes)
       ↓
   Round starts with course info
   ```

## 📊 Course Data in Rounds

When a round is created from a course, it stores:

```javascript
{
  id: 1234567890,
  courseName: "Torrey Pines Golf Club",    // From selection
  courseId: "local_torrey_pines",          // From selection
  courseLocation: { lat: 32.9150, lon: -117.2477 },
  date: "2024-11-16T...",
  holes: [
    {
      holeNumber: 1,
      par: 4,            // From course data
      handicap: 12,      // From course data
      length: 418,       // From course data
      swingCount: 0,     // User entry
      putts: 0,          // User entry
      score: 0,
      manuallyAdjusted: false
    },
    // ... 18 holes
  ],
  totalStrokes: 0,
  totalScore: 0,
  totalPar: 72         // Calculated from course
}
```

## ⚙️ Integration with Existing Features

### Hole Detail Page Updates
The hole detail page now shows:
- Course par for this hole (not just generic)
- Hole handicap (for match play)
- Hole yardage

**View the data**:
```javascript
// In hole-detail.js
onInit() {
  const hole = this.state.hole
  console.log(hole.par)       // Course-specific par
  console.log(hole.handicap)  // Course-specific handicap
  console.log(hole.length)    // Yardage
}
```

### Round Summary Updates
Shows course name prominently:
```
Course: Torrey Pines Golf Club
Front 9: 36
Back 9: 36
Total: 72 (+3)
```

## 🛠️ Limitations & Future Enhancements

### Current Limitations
1. **Course Database**: Only 2 sample courses pre-loaded
   - **Solution**: Add your courses to `courseDatabase.js`

2. **GPS Accuracy**: ±5-10 meters typical
   - **Acceptable for**: Finding nearby courses
   - **Not suitable for**: Precise shot tracking

3. **Battery Usage**: GPS drains battery quickly
   - **Current solution**: Only request GPS on-demand
   - **Future**: Cache location for 1-2 hours

4. **Network**: API queries require internet
   - **Current solution**: Local database only
   - **Future**: Query OpenStreetMap API with fallback

### Future Enhancement Ideas

#### Phase 1: User Database
- Let users add custom courses manually
- Save favorite courses for quick access
- Export/import course data

#### Phase 2: Online Integration
- Query OpenStreetMap API for all public courses
- Download course data on demand
- Sync with cloud

#### Phase 3: Advanced Tracking
- GPS waypoints per shot (distance tracking)
- Auto-detect fairway/green with GPS
- Shot accuracy analytics

#### Phase 4: Multi-player
- Compete with friends on same course
- Compare handicaps
- Leaderboards

## 📝 Code Examples

### Example: Add Your Course

```javascript
// Edit src/utils/courseDatabase.js

export const coursesDatabase = {
  'local_torrey_pines': { ... },
  'local_cypress_point': { ... },
  
  // ADD YOUR COURSE HERE:
  'local_my_course': {
    id: 'local_my_course',
    name: 'Pebble Beach Golf Links',
    location: { 
      lat: 36.5639,
      lon: -121.9496
    },
    holes: [
      { number: 1, par: 4, handicap: 10, length: 374 },
      { number: 2, par: 4, handicap: 12, length: 500 },
      { number: 3, par: 4, handicap: 8, length: 404 },
      { number: 4, par: 3, handicap: 18, length: 164 },
      { number: 5, par: 5, handicap: 2, length: 565 },
      { number: 6, par: 4, handicap: 14, length: 452 },
      { number: 7, par: 3, handicap: 17, length: 188 },
      { number: 8, par: 4, handicap: 16, length: 430 },
      { number: 9, par: 4, handicap: 6, length: 462 },
      { number: 10, par: 4, handicap: 11, length: 438 },
      { number: 11, par: 4, handicap: 9, length: 486 },
      { number: 12, par: 3, handicap: 15, length: 145 },
      { number: 13, par: 4, handicap: 7, length: 441 },
      { number: 14, par: 5, handicap: 3, length: 587 },
      { number: 15, par: 4, handicap: 13, length: 412 },
      { number: 16, par: 4, handicap: 5, length: 472 },
      { number: 17, par: 3, handicap: 19, length: 156 },
      { number: 18, par: 4, handicap: 4, length: 480 }
    ]
  }
}
```

### Example: Use GPS in Custom Page

```javascript
// In a new page: src/pages/my-gps-page.js

import { getLocationOnce, formatLocation } from '../utils/gpsUtils'

Page({
  state: {
    location: null,
    error: null,
    loading: false
  },

  async getLocation() {
    this.state.loading = true
    this.state.error = null
    
    try {
      this.state.location = await getLocationOnce(30000)
    } catch (err) {
      this.state.error = err.message
    }
    
    this.state.loading = false
    this.invalidate()
  }
})
```

## ✅ Testing Checklist

- [ ] GPS button appears on course selection
- [ ] GPS button works (gives "Finding location...")
- [ ] Nearby courses display correctly
- [ ] Can select a course from list
- [ ] Course data loads (par, handicap visible)
- [ ] Round starts with correct course name
- [ ] Hole detail shows course-specific par
- [ ] Summary shows course name
- [ ] Can add new courses to database
- [ ] App works without GPS (use course list)

## 🚀 Next Steps

1. **Add Your Courses**
   - Edit `courseDatabase.js`
   - Add your favorite local courses
   - Get par/handicap from scorecards

2. **Test GPS** (if device has GPS)
   - Build and deploy to Amazfit Balance
   - Go outside, open app
   - Tap "Find Nearby Courses"

3. **Customize Course List**
   - Remove unused courses
   - Keep only what you play

4. **Plan Future Features**
   - Distance tracking per shot?
   - Player comparison?
   - Statistics analytics?

---

Ready to play? 🏌️

Your app now supports complete course data with GPS detection. Add your courses and test it on the course!
