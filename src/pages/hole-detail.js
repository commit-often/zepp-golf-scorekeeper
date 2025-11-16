import { getRound, updateRound } from '../utils/storage'
import { calculateScore, calculateRoundTotals } from '../utils/golfData'
import { router } from '@zos/router'
import { HmSensor } from '@zos/sensor'

Page({
  state: {
    roundId: null,
    holeNumber: 1,
    hole: null,
    round: null,
    swingCount: 0,
    putts: 0,
    accelerometerActive: false,
    recentAcceleration: 0
  },

  build() {
    console.log('Hole Detail page built')
  },

  onInit() {
    const { roundId, holeNumber } = this.getParams()
    this.state.roundId = roundId
    this.state.holeNumber = holeNumber

    const round = getRound(roundId)
    if (round && holeNumber > 0 && holeNumber <= 18) {
      this.state.round = round
      this.state.hole = round.holes[holeNumber - 1]
      this.state.swingCount = this.state.hole.swingCount
      this.state.putts = this.state.hole.putts
    }

    this.initializeAccelerometer()
    this.invalidate()
  },

  initializeAccelerometer() {
    try {
      // Enable accelerometer for swing detection
      // This is a basic implementation - you may need to adjust thresholds
      const sensor = HmSensor.createSensor(HmSensor.id.ACCELEROMETER)
      
      sensor.onChange = (accel) => {
        this.detectSwing(accel)
      }
      
      this.state.accelerometerActive = true
    } catch (error) {
      console.error('Accelerometer init failed:', error)
    }
  },

  detectSwing(accel) {
    // Calculate magnitude of acceleration
    const magnitude = Math.sqrt(
      accel.x * accel.x + 
      accel.y * accel.y + 
      accel.z * accel.z
    )

    this.state.recentAcceleration = magnitude

    // Detect significant motion (golf swing pattern)
    // Threshold: 30+ is typical for a golf swing
    if (magnitude > 30) {
      // Could be a swing - user can confirm
      console.log('Swing detected with magnitude:', magnitude)
    }
  },

  incrementSwings() {
    this.state.swingCount++
    this.state.hole.swingCount = this.state.swingCount
    this.state.hole.manuallyAdjusted = true
    this.saveHole()
    this.invalidate()
  },

  decrementSwings() {
    if (this.state.swingCount > 0) {
      this.state.swingCount--
      this.state.hole.swingCount = this.state.swingCount
      this.state.hole.manuallyAdjusted = true
      this.saveHole()
      this.invalidate()
    }
  },

  incrementPutts() {
    this.state.putts++
    this.state.hole.putts = this.state.putts
    this.saveHole()
    this.invalidate()
  },

  decrementPutts() {
    if (this.state.putts > 0) {
      this.state.putts--
      this.state.hole.putts = this.state.putts
      this.saveHole()
      this.invalidate()
    }
  },

  saveHole() {
    this.state.hole.score = calculateScore(this.state.hole)
    
    const updatedRound = {
      ...this.state.round,
      holes: this.state.round.holes
    }
    const totals = calculateRoundTotals(updatedRound.holes)
    updatedRound.totalStrokes = totals.totalStrokes
    updatedRound.totalScore = totals.totalScore

    updateRound(this.state.roundId, updatedRound)
  },

  nextHole() {
    if (this.state.holeNumber < 18) {
      router.push({
        page: 'pages/hole-detail',
        params: {
          roundId: this.state.roundId,
          holeNumber: this.state.holeNumber + 1
        }
      })
    } else {
      this.finishRound()
    }
  },

  previousHole() {
    if (this.state.holeNumber > 1) {
      router.push({
        page: 'pages/hole-detail',
        params: {
          roundId: this.state.roundId,
          holeNumber: this.state.holeNumber - 1
        }
      })
    }
  },

  finishRound() {
    router.push({
      page: 'pages/round-summary',
      params: {
        roundId: this.state.roundId
      }
    })
  },

  onDestroy() {
    console.log('Hole Detail page destroyed')
  }
})
