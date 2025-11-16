// utils/gpsUtils.js
// GPS utilities for Amazfit Balance

import { HmSensor } from '@zos/sensor'

let gpsInstance = null
let gpsCallback = null
let gpsActiveFlag = false

/**
 * Check if GPS is available on this device
 * @returns {boolean} GPS availability
 */
export const isGPSAvailable = () => {
  try {
    return HmSensor.id.GPS !== undefined
  } catch (error) {
    console.error('GPS availability check failed:', error)
    return false
  }
}

/**
 * Initialize GPS sensor
 * @param {function} onLocationUpdate - Callback when location changes
 * @returns {object} GPS instance or null
 */
export const initializeGPS = (onLocationUpdate) => {
  try {
    if (!isGPSAvailable()) {
      console.warn('GPS not available on this device')
      return null
    }

    gpsInstance = HmSensor.createSensor(HmSensor.id.GPS)
    
    if (!gpsInstance) {
      console.warn('Failed to create GPS sensor')
      return null
    }

    gpsCallback = (data) => {
      if (data && data.lat && data.lon) {
        const locationData = {
          latitude: data.lat,
          longitude: data.lon,
          accuracy: data.accuracy || null,
          altitude: data.altitude || null,
          timestamp: Date.now()
        }
        
        onLocationUpdate(locationData)
      }
    }

    gpsInstance.onChange = gpsCallback
    gpsActiveFlag = false
    
    return gpsInstance
  } catch (error) {
    console.error('GPS initialization failed:', error)
    return null
  }
}

/**
 * Start GPS sampling
 * @returns {boolean} Success status
 */
export const startGPS = () => {
  try {
    if (!gpsInstance) {
      console.warn('GPS not initialized')
      return false
    }

    gpsInstance.start()
    gpsActiveFlag = true
    console.log('GPS started')
    return true
  } catch (error) {
    console.error('GPS start failed:', error)
    return false
  }
}

/**
 * Stop GPS sampling (saves battery)
 * @returns {boolean} Success status
 */
export const stopGPS = () => {
  try {
    if (!gpsInstance) return false
    
    gpsInstance.stop()
    gpsActiveFlag = false
    console.log('GPS stopped')
    return true
  } catch (error) {
    console.error('GPS stop failed:', error)
    return false
  }
}

/**
 * Get current GPS status
 * @returns {boolean} Is GPS currently active
 */
export const getGPSStatus = () => {
  return gpsActiveFlag
}

/**
 * Request single GPS location with timeout
 * Useful for one-time location queries
 * @param {number} timeout - Timeout in milliseconds (default: 30000)
 * @returns {promise} Location data or error
 */
export const getLocationOnce = (timeout = 30000) => {
  return new Promise((resolve, reject) => {
    if (!isGPSAvailable()) {
      reject(new Error('GPS not available'))
      return
    }

    let location = null
    let timeoutId = null
    let tempGPS = null

    try {
      tempGPS = HmSensor.createSensor(HmSensor.id.GPS)
      
      timeoutId = setTimeout(() => {
        if (tempGPS) tempGPS.stop()
        reject(new Error('GPS timeout - could not get location'))
      }, timeout)

      tempGPS.onChange = (data) => {
        if (data && data.lat && data.lon) {
          location = {
            latitude: data.lat,
            longitude: data.lon,
            accuracy: data.accuracy || null,
            timestamp: Date.now()
          }
          
          if (tempGPS) tempGPS.stop()
          clearTimeout(timeoutId)
          resolve(location)
        }
      }

      tempGPS.start()
    } catch (error) {
      clearTimeout(timeoutId)
      reject(error)
    }
  })
}

/**
 * Format location for display
 * @param {object} location - Location data from GPS
 * @returns {string} Formatted location string
 */
export const formatLocation = (location) => {
  if (!location) return 'No location'
  
  const lat = location.latitude.toFixed(4)
  const lon = location.longitude.toFixed(4)
  const accuracy = location.accuracy ? ` (±${location.accuracy.toFixed(0)}m)` : ''
  
  return `${lat}, ${lon}${accuracy}`
}

/**
 * Validate GPS coordinates
 * @param {number} latitude
 * @param {number} longitude
 * @returns {boolean} Valid coordinates
 */
export const validateCoordinates = (latitude, longitude) => {
  return (
    latitude >= -90 && latitude <= 90 &&
    longitude >= -180 && longitude <= 180
  )
}

export default {
  isGPSAvailable,
  initializeGPS,
  startGPS,
  stopGPS,
  isGPSActive,
  getLocationOnce,
  formatLocation,
  validateCoordinates
}
