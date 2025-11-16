import { createNewRound } from '../utils/golfData'
import { saveRound, loadAllRounds } from '../utils/storage'
import { router } from '@zos/router'

Page({
  state: {
    rounds: [],
    isRecording: false
  },

  build() {
    console.log('Home page built')
    this.loadRounds()
  },

  onInit() {
    this.loadRounds()
  },

  loadRounds() {
    this.state.rounds = loadAllRounds()
    this.invalidate()
  },

  startNewRound() {
    // Navigate to course selection first
    router.push({
      page: 'pages/course-select'
    })
  },

  startNewRoundQuick() {
    // Quick start with generic course
    const newRound = createNewRound()
    const roundId = saveRound(newRound)
    
    router.push({
      page: 'pages/hole-detail',
      params: {
        roundId: roundId,
        holeNumber: 1
      }
    })
  },

  resumeRound(roundId) {
    router.push({
      page: 'pages/round-summary',
      params: {
        roundId: roundId
      }
    })
  },

  onDestroy() {
    console.log('Home page destroyed')
  }
})
