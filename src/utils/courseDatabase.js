// utils/courseDatabase.js
// Local database of golf courses with hole-by-hole data

// Sample courses - You can add more with actual par/handicap data
export const coursesDatabase = {
  'local_torrey_pines': {
    id: 'local_torrey_pines',
    name: 'Torrey Pines Golf Club',
    location: { lat: 32.9150, lon: -117.2477 },
    holes: [
      { number: 1, par: 4, handicap: 12, length: 418 },
      { number: 2, par: 4, handicap: 8, length: 528 },
      { number: 3, par: 4, handicap: 16, length: 404 },
      { number: 4, par: 3, handicap: 18, length: 164 },
      { number: 5, par: 5, handicap: 2, length: 565 },
      { number: 6, par: 4, handicap: 10, length: 452 },
      { number: 7, par: 3, handicap: 17, length: 188 },
      { number: 8, par: 4, handicap: 14, length: 398 },
      { number: 9, par: 4, handicap: 6, length: 467 },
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
  },
  'local_cypress_point': {
    id: 'local_cypress_point',
    name: 'Cypress Point Club',
    location: { lat: 36.5706, lon: -121.9456 },
    holes: [
      { number: 1, par: 4, handicap: 11, length: 415 },
      { number: 2, par: 3, handicap: 17, length: 168 },
      { number: 3, par: 4, handicap: 13, length: 368 },
      { number: 4, par: 5, handicap: 1, length: 570 },
      { number: 5, par: 4, handicap: 9, length: 515 },
      { number: 6, par: 3, handicap: 19, length: 138 },
      { number: 7, par: 4, handicap: 15, length: 388 },
      { number: 8, par: 4, handicap: 7, length: 470 },
      { number: 9, par: 4, handicap: 5, length: 509 },
      { number: 10, par: 4, handicap: 10, length: 432 },
      { number: 11, par: 4, handicap: 14, length: 397 },
      { number: 12, par: 3, handicap: 18, length: 155 },
      { number: 13, par: 4, handicap: 6, length: 487 },
      { number: 14, par: 5, handicap: 2, length: 598 },
      { number: 15, par: 3, handicap: 16, length: 151 },
      { number: 16, par: 4, handicap: 12, length: 441 },
      { number: 17, par: 4, handicap: 8, length: 456 },
      { number: 18, par: 4, handicap: 4, length: 498 }
    ]
  }
}

/**
 * Calculate distance between two GPS coordinates using Haversine formula
 * @param {number} lat1 - User latitude
 * @param {number} lon1 - User longitude
 * @param {number} lat2 - Course latitude
 * @param {number} lon2 - Course longitude
 * @returns {number} Distance in kilometers
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Earth radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c // Distance in km
}

/**
 * Find nearby courses within a radius
 * @param {number} userLat - User latitude
 * @param {number} userLon - User longitude
 * @param {number} radiusKm - Search radius in kilometers (default: 5)
 * @returns {array} Sorted array of nearby courses
 */
export const findNearbyCourses = (userLat, userLon, radiusKm = 5) => {
  const nearby = Object.values(coursesDatabase)
    .map(course => ({
      ...course,
      distance: calculateDistance(userLat, userLon, course.location.lat, course.location.lon)
    }))
    .filter(course => course.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance)
  
  return nearby
}

/**
 * Get a specific course by ID
 * @param {string} courseId - Course identifier
 * @returns {object} Course data with holes
 */
export const getCourseData = (courseId) => {
  return coursesDatabase[courseId] || null
}

/**
 * Get all available courses
 * @returns {array} All courses in database
 */
export const getAllCourses = () => {
  return Object.values(coursesDatabase)
}

/**
 * Calculate par for front 9 and back 9
 * @param {object} course - Course data
 * @returns {object} Front 9 and Back 9 pars
 */
export const calculateCoursePars = (course) => {
  const front9 = course.holes.slice(0, 9).reduce((sum, hole) => sum + hole.par, 0)
  const back9 = course.holes.slice(9, 18).reduce((sum, hole) => sum + hole.par, 0)
  
  return {
    front9,
    back9,
    total: front9 + back9
  }
}

/**
 * Calculate course handicap rating and slope (if available)
 * @param {object} course - Course data
 * @returns {object} Difficulty ratings
 */
export const calculateCourseRating = (course) => {
  // Average handicap across all holes
  const avgHandicap = course.holes.reduce((sum, hole) => sum + hole.handicap, 0) / 18
  
  return {
    handicapRating: avgHandicap,
    difficulty: avgHandicap > 11 ? 'Hard' : avgHandicap > 7 ? 'Medium' : 'Easy'
  }
}
