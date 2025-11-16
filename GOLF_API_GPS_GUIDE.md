# Golf Course API & GPS Integration Guide

## 📊 Available Golf Course Data Options

### 1. **SportsFirst Golf Course API** ❌ Paid
- **Cost**: Commercial (contact for pricing)
- **Coverage**: Global - USA, India, Australia
- **Data Includes**:
  - Course layouts and hole metrics
  - Yardage and difficulty rankings
  - Par and handicap data
  - Real-time tournament data
- **Documentation**: Developer-first API docs
- **Website**: https://www.sportsfirst.net/sportsapi/golf-course-api
- **Contact**: https://www.sportsfirst.net/contact

**Pros**: Comprehensive, real-time, reliable
**Cons**: Expensive, not suitable for hobby projects

---

### 2. **OpenStreetMap (OSM)** ✅ FREE
- **Cost**: Completely free
- **Coverage**: Global user-contributed data
- **How It Works**: 
  - Golf courses are tagged in OSM database
  - Access via Overpass API (free query service)
  - REST API with GeoJSON responses

**Data Available**:
- Course location (latitude/longitude)
- Course name
- Number of holes
- Par (if mapped)
- Contact info, website

**Example Query**:
```bash
# Find all golf courses within 5km radius
curl -X GET "https://overpass-api.de/api/interpreter?data=[out:json];
(node[leisure=golf_course](around:5000,40.7128,-74.0060);
way[leisure=golf_course](around:5000,40.7128,-74.0060););
out center;"
```

**Pros**: Free, open-source, global coverage
**Cons**: Data quality varies by region, less detailed hole-by-hole info

---

### 3. **Google Places API** ⚠️ Freemium
- **Cost**: Free tier with limited requests (150 requests/day)
- **Coverage**: Global
- **Features**:
  - Find nearby golf courses by GPS
  - Course details, ratings, photos
  - Hours, contact, website

**Example**:
```javascript
// Search for golf courses near user
const service = new google.maps.places.PlacesService(map);
service.nearbySearch({
  location: userLocation,
  radius: 5000,
  type: 'golf_course'
}, callback);
```

**Pros**: Easy integration, good data quality
**Cons**: Limited free tier, requires API key, personal data tracking

---

### 4. **USGA Course Database** ⚠️ Limited
- **Cost**: Free
- **Coverage**: USA only
- **Data**: Handicap index, par, slope
- **Access**: Manual lookup, not API-friendly
- **Website**: https://www.usga.org/

---

### 5. **Manual JSON Database** ✅ FREE (DIY)
Create your own local database file:
```json
{
  "courses": [
    {
      "id": 1,
      "name": "Pebble Beach Golf Links",
      "location": {
        "lat": 36.5639,
        "lng": -121.9496
      },
      "holes": [
        {
          "number": 1,
          "par": 4,
          "handicap": 10,
          "length": 374
        }
      ]
    }
  ]
}
```

**Pros**: Complete control, no API limits, offline use
**Cons**: Manual data entry, maintenance required

---

## 🌍 Recommended Solution for Your App

### **Hybrid Approach** (Best for Amazfit Balance)

**Tier 1: OpenStreetMap (Primary - FREE)**
- Get GPS location
- Query nearby courses
- Display course name & location
- Works offline after initial load

**Tier 2: Local JSON Database (Secondary - FREE)**
- Hardcode courses user plays frequently
- Include detailed hole-by-hole data
- Fallback if OpenStreetMap data incomplete

**Tier 3: Google Places (Optional - FREE TIER)**
- Enhanced course details
- Photos and reviews
- Better course discovery

---

## 🛰️ GPS Integration for Amazfit Balance

### Zepp OS GPS Support

**Check Device Support**:
```javascript
import { HmSensor } from '@zos/sensor'

// Not all devices have GPS
const hasGPS = HmSensor.id.GPS !== undefined
```

**Query Supported Sensors**:
```javascript
// Check at runtime
const gps = HmSensor.createSensor(HmSensor.id.GPS)
if (gps) {
  console.log('GPS available')
}
```

**Amazfit Balance GPS Capability**:
- ✅ Has GPS built-in
- ✅ Can access location data
- ⚠️ Zepp OS API support varies
- ⚠️ May require special permissions

### Implementation Steps

#### Step 1: Initialize GPS
```javascript
import { HmSensor } from '@zos/sensor'

let gpsData = null

const initGPS = () => {
  try {
    const gps = HmSensor.createSensor(HmSensor.id.GPS)
    
    gps.onChange = (data) => {
      gpsData = {
        latitude: data.lat,
        longitude: data.lon,
        accuracy: data.accuracy,
        timestamp: Date.now()
      }
      
      // Update course list when location changes
      updateNearbyCoures(data.lat, data.lon)
    }
    
    gps.start()
    console.log('GPS started')
    
  } catch (error) {
    console.error('GPS not available:', error)
  }
}
```

#### Step 2: Find Nearby Courses (OpenStreetMap)
```javascript
import { saveRound, loadAllRounds } from './storage'

// Local cache of courses
let courseDatabase = []

const findNearbyCoures = async (lat, lon, radiusKm = 5) => {
  try {
    const query = `
      [out:json];
      (
        node[leisure=golf_course](around:${radiusKm * 1000},${lat},${lon});
        way[leisure=golf_course](around:${radiusKm * 1000},${lat},${lon});
      );
      out center;
    `
    
    const response = await fetch(
      'https://overpass-api.de/api/interpreter',
      {
        method: 'POST',
        body: 'data=' + encodeURIComponent(query)
      }
    )
    
    const data = await response.json()
    
    // Parse OpenStreetMap results
    const courses = data.elements.map(element => ({
      id: element.id,
      name: element.tags.name || 'Unnamed Course',
      lat: element.center?.lat || element.lat,
      lon: element.center?.lon || element.lon,
      website: element.tags.website || null,
      phone: element.tags.phone || null,
      distance: calculateDistance(lat, lon, element.center?.lat || element.lat, element.center?.lon || element.lon)
    }))
    
    return courses.sort((a, b) => a.distance - b.distance)
    
  } catch (error) {
    console.error('Error fetching courses:', error)
    return [] // Return cached or empty
  }
}

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  // Haversine formula
  const R = 6371 // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c // Distance in km
}
```

#### Step 3: Course Selection UI
```javascript
// pages/course-select.js
Page({
  state: {
    userLat: null,
    userLon: null,
    nearbyCourses: [],
    selectedCourse: null
  },

  build() {
    this.requestGPS()
  },

  requestGPS() {
    // Get current location
    HmSensor.createSensor(HmSensor.id.GPS).onChange = (data) => {
      this.state.userLat = data.lat
      this.state.userLon = data.lon
      this.loadNearbyCourses()
    }
  },

  async loadNearbyCourses() {
    this.state.nearbyCourses = await findNearbyCoures(
      this.state.userLat,
      this.state.userLon,
      5 // 5km radius
    )
    this.invalidate()
  },

  selectCourse(courseId) {
    const course = this.state.nearbyCourses.find(c => c.id === courseId)
    this.state.selectedCourse = course
    
    // Load course data (default pars, etc.)
    this.loadCourseData(course)
  },

  loadCourseData(course) {
    // Look up course details from:
    // 1. Local database
    // 2. OpenStreetMap
    // 3. Create default 18-hole Par 4
    
    const courseData = {
      id: course.id,
      name: course.name,
      holes: Array.from({ length: 18 }, (_, i) => ({
        number: i + 1,
        par: 4, // Default, could be customized
        handicap: i + 1,
        length: 400 // Default yardage
      }))
    }
    
    // Start round with this course
    router.push({
      page: 'pages/hole-detail',
      params: { courseData }
    })
  }
})
```

---

## 📱 Complete GPS + Course Selection Flow

```
User Starts App
        ↓
Request GPS Permission
        ↓
Get Current Location (Lat/Lon)
        ↓
Query OpenStreetMap API
        ↓
"Nearby courses found!"
        ↓
Show Course List:
- [1] Pebble Beach (0.2 km away)
- [2] Spyglass Hill (0.5 km away)
- [3] Torrey Pines (2.1 km away)
        ↓
User Selects Course
        ↓
Load Course Data:
- 18 holes
- Par for each hole
- Handicap index
- Yardage
        ↓
Start New Round
```

---

## 🗄️ Recommended Database for Your App

### Option A: OpenStreetMap + Local Cache (Recommended)
```javascript
// utils/courseDatabase.js
const courseCache = {
  'osm_12345': {
    name: 'Local Course',
    holes: [...],
    lastUpdated: timestamp
  }
}

export const getCourseData = async (courseId, lat, lon) => {
  // Check local cache first
  if (courseCache[courseId]) {
    return courseCache[courseId]
  }
  
  // Fetch from OpenStreetMap
  const data = await fetchFromOSM(courseId, lat, lon)
  
  // Cache it
  courseCache[courseId] = data
  
  return data
}
```

### Option B: Manual JSON Database
```json
{
  "courses": [
    {
      "id": "local_1",
      "name": "Torrey Pines",
      "location": { "lat": 32.9150, "lon": -117.2477 },
      "holes": [
        { "number": 1, "par": 4, "handicap": 12, "length": 418 },
        { "number": 2, "par": 4, "handicap": 8, "length": 528 }
        // ... all 18 holes
      ]
    }
  ]
}
```

---

## ⚙️ Implementation Complexity

| Feature | Difficulty | Time | Notes |
|---------|-----------|------|-------|
| GPS Detection | Easy | 30 min | Query current location |
| OpenStreetMap Query | Medium | 1-2 hr | API calls, parsing |
| Course Selection UI | Medium | 1-2 hr | New page + navigation |
| Hole Data Loading | Easy | 30 min | Load into model |
| **Total** | **Medium** | **3-5 hr** | Real value! |

---

## ⚠️ Zepp OS Limitations to Consider

### GPS on Amazfit Balance
1. **Battery Impact**: GPS drains battery quickly
2. **Accuracy**: ±5-10m typical accuracy
3. **Startup Time**: Takes 10-30s to lock
4. **Permission**: May need user approval

### API Access from Zepp OS
1. **Network**: Mini programs have limited network
2. **HTTPS Only**: API calls must be secure
3. **Timeout**: Requests may timeout
4. **Background**: No background GPS running

### Solutions
```javascript
// Only request GPS when needed
const getLocationOnDemand = () => {
  // Start GPS only when user needs to select course
  // Stop GPS after selection
  gps.start()
  // ... get location ...
  gps.stop() // Save battery
}

// Offline fallback
const offlineCoures = [
  { name: 'Local Course 1', ... },
  { name: 'Local Course 2', ... }
]

// Timeout handling
const fetchWithTimeout = (url, timeout = 5000) => {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ])
}
```

---

## 🚀 Next Steps to Implement

1. **Phase 1 (MVP)**: Manual course entry
   - User types course name
   - User enters hole pars manually
   - Simple, no API needed

2. **Phase 2 (Easy)**: Local course database
   - Create JSON with 5-10 favorite courses
   - User picks from list
   - No API calls

3. **Phase 3 (Medium)**: GPS detection
   - Add GPS support
   - Show nearby courses
   - Integrate OpenStreetMap query

4. **Phase 4 (Advanced)**: Full automation
   - Auto-load course data
   - Multi-course support
   - Distance/handicap tracking

---

## 💡 My Recommendation

**Start with Manual Entry** → **Add Local Database** → **Add GPS Later**

Why?
- Gets app working faster
- Users can start playing immediately
- GPS integration is complex on Zepp OS
- Can add GPS as an enhancement

Would you like me to implement Phase 1 (manual course entry) now?
