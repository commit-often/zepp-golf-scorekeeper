import { getRound, updateRound, deleteRound } from '../utils/storage'
import { router } from '@zos/router'

Page({
  state: {
    roundId: null,
    round: null,
    frontNine: [],
    backNine: [],
    frontTotal: 0,
    backTotal: 0
  },

  build() {
    console.log('Round Summary page built')
  },

  onInit() {
    const { roundId } = this.getParams()
    this.state.roundId = roundId

    const round = getRound(roundId)
    if (round) {
      this.state.round = round
      this.calculateScores()
    }

    this.invalidate()
  },

  calculateScores() {
    const holes = this.state.round.holes

    // Front 9
    this.state.frontNine = holes.slice(0, 9)
    this.state.frontTotal = this.state.frontNine.reduce(
      (sum, hole) => sum + hole.swingCount + hole.putts,
      0
    )

    // Back 9
    this.state.backNine = holes.slice(9, 18)
    this.state.backTotal = this.state.backNine.reduce(
      (sum, hole) => sum + hole.swingCount + hole.putts,
      0
    )
  },

  editHole(holeNumber) {
    router.push({
      page: 'pages/hole-detail',
      params: {
        roundId: this.state.roundId,
        holeNumber: holeNumber
      }
    })
  },

  saveRound() {
    // Round is already saved, just return to home
    router.back()
  },

  discardRound() {
    if (confirm('Are you sure you want to discard this round?')) {
      deleteRound(this.state.roundId)
      router.back()
    }
  },

  finishRound() {
    // Mark round as complete
    const updatedRound = {
      ...this.state.round,
      active: false,
      completedAt: new Date().toISOString()
    }
    updateRound(this.state.roundId, updatedRound)
    router.back()
  },

  onDestroy() {
    console.log('Round Summary page destroyed')
  }
})
