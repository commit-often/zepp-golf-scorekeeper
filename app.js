// Main app entry point for Golf Score Keeper
App({
  onCreate() {
    console.log('Golf Score Keeper app created')
    this.globalData = {
      currentRound: null,
      rounds: []
    }
  },
  onDestroy() {
    console.log('Golf Score Keeper app destroyed')
  }
})
