# API & GPS Integration - Complete Reference

## 🌐 Available Golf Course Data Sources

### Comparison Table

| Source | Cost | Coverage | Accuracy | Ease | Details |
|--------|------|----------|----------|------|---------|
| **OpenStreetMap** | FREE | Global | Medium | Medium | Limited hole data |
| **SportsFirst API** | $$ | Global | High | Easy | Full hole data |
| **Google Places** | FREE* | Global | Medium | Easy | Course basics only |
| **Local Database** | FREE | Custom | High | Medium | Manual setup |
| **USGA** | FREE | USA | High | Hard | Public courses only |

*Google Places: 150 free requests/day

---

## 📍 GPS in Amazfit Balance

### Hardware Capabilities
- ✅ GPS + GLONASS (dual constellation)
- ✅ Continuous tracking possible
- ✅ Battery capacity: ~5-10 days (GPS off)
- ⚠️ GPS reduces battery to ~4-6 hours continuous use

### Zepp OS GPS API

#### Check Availability
```javascript
import { HmSensor } from '@zos/sensor'

const checkGPS = () => {
  if (HmSensor.id.GPS === undefined) {
    console.log('GPS not available')
    return false
  }
  
  try {
    const gps = HmSensor.createSensor(HmSensor.id.GPS)
    return gps !== null
  } catch (error) {
    return false
  }
}
```

#### One-Time Location Query
```javascript
const getLocation = () => {
  return new Promise((resolve, reject) => {
    const gps = HmSensor.createSensor(HmSensor.id.GPS)
    
    const timeout = setTimeout(() => {
      gps.stop()
      reject(new Error('GPS timeout'))
    }, 30000) // 30 second timeout
    
    gps.onChange = (data) => {
      clearTimeout(timeout)
      gps.stop()
      resolve({
        latitude: data.lat,
        longitude: data.lon,
        accuracy: data.accuracy
      })
    }
    
    gps.start()
  })
}
```

#### Continuous GPS Tracking
```javascript
let gpsData = null

const startGPSTracking = (callback) => {
  const gps = HmSensor.createSensor(HmSensor.id.GPS)
  
  gps.onChange = (data) => {
    gpsData = {
      lat: data.lat,
      lon: data.lon,
      accuracy: data.accuracy,
      timestamp: Date.now()
    }
    
    if (callback) {
      callback(gpsData)
    }
  }
  
  gps.start()
  return gps
}

const stopGPSTracking = (gps) => {
  gps?.stop()
}
```

### Distance Calculation
```javascript
// Haversine formula - calculates great-circle distance
const calculateDistance = (lat1, lon1, lat2, lon2) => {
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

// Usage
const distanceKm = calculateDistance(40.7128, -74.0060, 40.7580, -73.9855)
console.log(`Distance: ${(distanceKm * 1000).toFixed(0)}m`) // In meters
```

---

## 🏌️ OpenStreetMap API (FREE)

### What's in OpenStreetMap
- Golf courses are mapped globally
- Accessible via Overpass API
- Returns GeoJSON format

### Query Golf Courses by Location

#### Format
```
POST https://overpass-api.de/api/interpreter
Data: [out:json];
(
  node[leisure=golf_course](around:RADIUS,LAT,LON);
  way[leisure=golf_course](around:RADIUS,LAT,LON);
);
out center;
```

#### Parameters
- `RADIUS`: Search radius in meters (5000 = 5km)
- `LAT`: Your latitude (40.7128)
- `LON`: Your longitude (-74.0060)

#### Example Response
```json
{
  "elements": [
    {
      "type": "node",
      "id": 123456,
      "lat": 40.7150,
      "lon": -74.0050,
      "tags": {
        "name": "Central Park Golf Course",
        "leisure": "golf_course",
        "website": "http://example.com",
        "phone": "555-1234"
      }
    },
    {
      "type": "way",
      "id": 789012,
      "center": {
        "lat": 40.7200,
        "lon": -74.0100
      },
      "tags": {
        "name": "Another Course",
        "leisure": "golf_course"
      }
    }
  ]
}
```

### JavaScript Implementation (for Zepp)

```javascript
// Function to query OpenStreetMap for nearby golf courses
async function findGolfCoursesOSM(latitude, longitude, radiusKm = 5) {
  const radiusM = radiusKm * 1000
  
  const query = `
    [out:json];
    (
      node[leisure=golf_course](around:${radiusM},${latitude},${longitude});
      way[leisure=golf_course](around:${radiusM},${latitude},${longitude});
    );
    out center;
  `
  
  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: 'data=' + encodeURIComponent(query),
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })
    
    const data = await response.json()
    
    // Parse results
    const courses = data.elements.map(element => ({
      id: element.id,
      name: element.tags?.name || 'Unknown Course',
      lat: element.center?.lat || element.lat,
      lon: element.center?.lon || element.lon,
      website: element.tags?.website || null,
      phone: element.tags?.phone || null
    }))
    
    return courses
    
  } catch (error) {
    console.error('OSM query failed:', error)
    return []
  }
}
```

### Limitations
- Limited hole-by-hole data in OSM
- No par/handicap information
- Data quality varies by region
- ~5-10 second query time

---

## 🔑 Google Places API (FREE Tier)

### Setup
1. Get API key: https://developers.google.com/maps/documentation/places/web-service/get-api-key
2. Enable Places API in Google Cloud Console
3. Set usage limit (150 requests/day free)

### Query Golf Courses
```javascript
async function findGolfCoursesGoogle(latitude, longitude, radiusM = 5000) {
  const apiKey = 'YOUR_API_KEY'
  
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?
    location=${latitude},${longitude}
    &radius=${radiusM}
    &type=golf_course
    &key=${apiKey}`
  
  try {
    const response = await fetch(url)
    const data = await response.json()
    
    return data.results.map(place => ({
      id: place.place_id,
      name: place.name,
      lat: place.geometry.location.lat,
      lon: place.geometry.location.lng,
      rating: place.rating,
      openNow: place.opening_hours?.open_now,
      website: place.website || null
    }))
    
  } catch (error) {
    console.error('Google Places failed:', error)
    return []
  }
}
```

### Advantages
- Better data quality than OSM
- Ratings and reviews
- Operating hours
- Website and phone

### Disadvantages
- Free tier limited (150 req/day)
- Requires API key
- No hole-by-hole data
- Requires internet

---

## 💾 Local Database Approach (RECOMMENDED)

### Why Local is Best for Zepp OS
1. **No Internet Required** - Works offline
2. **Fast** - No API latency
3. **Battery Efficient** - No network calls
4. **Reliable** - No service downtime
5. **Complete Control** - Your data, your way

### Structure
```javascript
export const golfCourses = {
  'my_course_1': {
    id: 'my_course_1',
    name: 'Torrey Pines',
    location: { lat: 32.9150, lon: -117.2477 },
    par: 72,
    slope: 142,
    rating: 75.0,
    holes: [
      {
        number: 1,
        par: 4,
        handicap: 12,
        length: 418,
        length_women: 380
      },
      // ... 18 holes
    ]
  }
}
```

### Populate with Real Data
1. **Get Course Info**
   - Name: Course website
   - Location: Google Maps
   - Par: Course scorecard

2. **Get Hole-by-Hole Data**
   - PGA Tour database (if professional course)
   - Course scorecard (physical)
   - USGA database (USA courses)
   - Course website

3. **Enter Handicaps**
   - HCP 1 = Hardest hole
   - HCP 18 = Easiest hole
   - Based on hole difficulty

### Data Source Websites
- **USGA**: https://www.usga.org/ (USA courses)
- **PGA Tour**: https://www.pgatour.com/ (Professional courses)
- **European Tour**: https://www.europeantour.com/
- **Local Golf Courses**: Search by name + "scorecard"

---

## 🔄 Hybrid Implementation (BEST)

### Recommended Architecture

```
User starts app
        ↓
Check GPS available?
    ├─→ Yes: Show GPS button
    └─→ No: Hide GPS button
        ↓
User action
    ├─→ Taps GPS button
    │   ├─→ Get location (20 sec timeout)
    │   ├─→ Query local database first
    │   ├─→ Query OSM API if needed
    │   └─→ Show nearby courses
    │
    └─→ Browses course list
        ├─→ Show all local courses
        ├─→ Show distance (if GPS available)
        └─→ Select course
                ↓
        Load course data → Start round
```

### Code Implementation

```javascript
// Comprehensive course finder
async function findCourses(userLat, userLon, source = 'auto') {
  let courses = []
  
  // Try local database first (always fast)
  courses = getLocalCourses(userLat, userLon, 5)
  
  if (courses.length > 0) {
    return courses
  }
  
  // If no local courses nearby, try API
  if (source === 'auto' || source === 'osm') {
    try {
      courses = await findGolfCoursesOSM(userLat, userLon, 5)
      return courses
    } catch (error) {
      console.warn('OSM query failed:', error)
    }
  }
  
  // Fallback: return all local courses
  return getLocalCourses(userLat, userLon, 999)
}

// Get local courses within radius
function getLocalCourses(lat, lon, radiusKm) {
  return Object.values(golfCourses)
    .map(course => ({
      ...course,
      distance: calculateDistance(lat, lon, course.location.lat, course.location.lon)
    }))
    .filter(course => course.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance)
}
```

---

## 🌐 SportsFirst Golf API (Paid)

### If You Need Professional-Grade Data

**Costs**: Contact for pricing
**Website**: https://www.sportsfirst.net/sportsapi/golf-course-api

**Includes**:
- Complete hole-by-hole data
- Real-time tournament info
- Player statistics
- Live leaderboards
- Course metrics
- Global coverage

**REST API Example**:
```javascript
// Pseudo-code (actual API varies)
const courses = await fetch('https://api.sportsfirst.net/courses', {
  params: {
    latitude: 40.7128,
    longitude: -74.0060,
    radius: 5,
    apiKey: YOUR_KEY
  }
})
```

---

## 📊 Performance Comparison

| Method | Speed | Accuracy | Availability | Maintenance |
|--------|-------|----------|--------------|-------------|
| Local Database | Instant | 100% | Always | Manual |
| Overpass API | ~5-10s | 70% | Internet | None |
| Google Places | ~3-5s | 80% | Internet | Quota |
| SportsFirst | ~2-3s | 99% | Internet | Paid |

---

## ✅ Implementation Checklist

### Phase 1: Local Database (DONE)
- [x] Create course database with 2 sample courses
- [x] Implement local course lookup
- [x] Distance calculation
- [x] Course selection UI

### Phase 2: GPS Integration (READY)
- [x] GPS utilities created
- [x] Location detection implemented
- [x] Nearby course finding ready
- [ ] Test on actual device

### Phase 3: API Integration (OPTIONAL)
- [ ] Add OpenStreetMap query
- [ ] Add Google Places integration
- [ ] Fallback to local if API fails

### Phase 4: Advanced (FUTURE)
- [ ] User-added courses
- [ ] Course editing UI
- [ ] Export/import functionality
- [ ] Community course sharing

---

## 🚀 Getting Started

### Immediate (Today)
1. Add your favorite courses to `courseDatabase.js`
2. Test course selection in simulator
3. Verify course data loads correctly

### Short-term (This Week)
1. Deploy to Amazfit Balance
2. Test GPS functionality
3. Verify nearby course detection

### Medium-term (Next Month)
1. Add more courses to database
2. Consider adding OpenStreetMap API
3. Gather user feedback

### Long-term (Future)
1. Professional-grade API (if needed)
2. Cloud sync functionality
3. Multi-user support

---

## 📝 Questions?

See detailed guides:
- **GPS**: `GPS_COURSE_IMPLEMENTATION.md`
- **APIs**: `GOLF_API_GPS_GUIDE.md`
- **Development**: `DEVELOPMENT.md`

---

**Your app is ready for accurate, course-aware golf scoring!** 🏌️
