// Golf-specific data utilities

export const createNewRound = (courseInfo = {}) => {
  return {
    courseName: courseInfo.courseName || 'My Course',
    courseId: courseInfo.courseId || null,
    courseLocation: courseInfo.courseLocation || null,
    holes: Array.from({ length: 18 }, (_, i) => createNewHole(i + 1, courseInfo.defaultPar || 4)),
    totalScore: 0,
    totalStrokes: 0,
    totalPar: 0,
    date: new Date().toISOString(),
    active: true
  }
}

export const createNewHole = (holeNumber, par = 4) => {
  return {
    holeNumber,
    par,
    handicap: holeNumber, // Placeholder, overridden by course data
    length: 0, // Yardage
    swingCount: 0,
    putts: 0,
    score: 0,
    notes: '',
    chipDetected: false,
    putDetected: false,
    manuallyAdjusted: false
  }
}

export const calculateScore = (hole) => {
  return hole.swingCount + hole.putts
}

export const calculateRoundTotals = (holes) => {
  const totalStrokes = holes.reduce((sum, hole) => sum + (hole.swingCount + hole.putts), 0)
  const totalPar = holes.reduce((sum, hole) => sum + hole.par, 0)
  const totalScore = totalStrokes - totalPar
  return { totalStrokes, totalScore, totalPar }
}

export const getHoleHandicap = (hole) => {
  // Return the handicap for a specific hole
  return hole.handicap || 18
}

export const getNineHoleStats = (holes, start, end) => {
  const nineHoles = holes.slice(start, end)
  const totalPar = nineHoles.reduce((sum, h) => sum + h.par, 0)
  const totalStrokes = nineHoles.reduce((sum, h) => sum + (h.swingCount + h.putts), 0)
  const totalScore = totalStrokes - totalPar
  
  return {
    totalPar,
    totalStrokes,
    totalScore
  }
}

export const getScoreFormatted = (score) => {
  if (score > 0) return `+${score}`
  if (score < 0) return `${score}`
  return 'E'
}
