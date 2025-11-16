// Storage utility for persisting golf round data
import { LocalStorage } from '@zos/storage'

const storage = new LocalStorage()

export const saveRound = (round) => {
  const rounds = loadAllRounds()
  rounds.push({
    ...round,
    id: Date.now(),
    savedAt: new Date().toISOString()
  })
  storage.setItem('rounds', JSON.stringify(rounds))
  return rounds[rounds.length - 1].id
}

export const loadAllRounds = () => {
  try {
    const data = storage.getItem('rounds')
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error loading rounds:', error)
    return []
  }
}

export const getRound = (roundId) => {
  const rounds = loadAllRounds()
  return rounds.find(r => r.id === roundId)
}

export const updateRound = (roundId, updates) => {
  const rounds = loadAllRounds()
  const index = rounds.findIndex(r => r.id === roundId)
  if (index !== -1) {
    rounds[index] = { ...rounds[index], ...updates }
    storage.setItem('rounds', JSON.stringify(rounds))
    return rounds[index]
  }
  return null
}

export const deleteRound = (roundId) => {
  let rounds = loadAllRounds()
  rounds = rounds.filter(r => r.id !== roundId)
  storage.setItem('rounds', JSON.stringify(rounds))
}
