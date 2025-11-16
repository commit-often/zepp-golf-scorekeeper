// pages/course-select.js
// Course selection screen - lets users pick a course via GPS or from list

import { router } from '@zos/router'
import { findNearbyCourses, getCourseData, getAllCourses } from '../utils/courseDatabase'
import { getLocationOnce, isGPSAvailable } from '../utils/gpsUtils'
import { createNewRound } from '../utils/golfData'
import { saveRound } from '../utils/storage'

Page({
  state: {
    loadingLocation: false,
    gpsAvailable: false,
    allCourses: [],
    nearbyCourses: [],
    userLocation: null,
    showNearbyOnly: false,
    selectedCourseId: null
  },

  build() {
    console.log('Course Select page built')
    this.checkGPS()
    this.loadCourses()
  },

  onInit() {
    this.checkGPS()
    this.loadCourses()
    this.invalidate()
  },

  checkGPS() {
    this.state.gpsAvailable = isGPSAvailable()
  },

  loadCourses() {
    // Load all courses into the list
    this.state.allCourses = getAllCourses()
  },

  async requestLocation() {
    this.state.loadingLocation = true
    this.invalidate()

    try {
      const location = await getLocationOnce(20000) // 20 second timeout
      this.state.userLocation = location
      
      // Find nearby courses
      this.state.nearbyCourses = findNearbyCourses(
        location.latitude,
        location.longitude,
        5 // 5km radius
      )
      
      this.state.showNearbyOnly = true
      
    } catch (error) {
      console.error('Location request failed:', error)
      // Fall back to all courses
      this.state.showNearbyOnly = false
    } finally {
      this.state.loadingLocation = false
      this.invalidate()
    }
  },

  getCoursesList() {
    if (this.state.showNearbyOnly && this.state.nearbyCourses.length > 0) {
      return this.state.nearbyCourses
    }
    return this.state.allCourses
  },

  selectCourse(courseId) {
    const course = getCourseData(courseId)
    
    if (!course) {
      console.error('Course not found:', courseId)
      return
    }

    // Create a new round with this course's data
    const newRound = createNewRound({
      courseName: course.name,
      courseId: course.id,
      courseLocation: course.location
    })

    // Override holes with course-specific data
    newRound.holes = course.holes.map((courseHole, index) => ({
      holeNumber: courseHole.number,
      par: courseHole.par,
      handicap: courseHole.handicap,
      length: courseHole.length,
      swingCount: 0,
      putts: 0,
      score: 0,
      notes: '',
      manuallyAdjusted: false
    }))

    // Save the round
    const roundId = saveRound(newRound)

    // Navigate to hole detail for hole 1
    router.push({
      page: 'pages/hole-detail',
      params: {
        roundId: roundId,
        holeNumber: 1
      }
    })
  },

  onDestroy() {
    console.log('Course Select page destroyed')
  }
})
