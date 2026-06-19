export interface SM2Params {
  easeFactor: number
  interval: number
  repetitions: number
  lastReviewDate: number
  quality: number
}

export interface SM2Result {
  easeFactor: number
  interval: number
  repetitions: number
  nextReviewDate: number
  mastered: boolean
}

export function sm2(params: SM2Params): SM2Result {
  const { easeFactor, interval, repetitions, lastReviewDate, quality } = params

  let newEaseFactor = easeFactor
  let newInterval = interval
  let newRepetitions = repetitions

  if (quality >= 3) {
    if (repetitions === 0) {
      newInterval = 1
    } else if (repetitions === 1) {
      newInterval = 6
    } else {
      newInterval = Math.round(interval * easeFactor)
    }
    newRepetitions = repetitions + 1
  } else {
    newRepetitions = 0
    newInterval = 1
  }

  newEaseFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  )

  const mastered = newRepetitions >= 4 && newEaseFactor >= 2.0

  return {
    easeFactor: newEaseFactor,
    interval: newInterval,
    repetitions: newRepetitions,
    nextReviewDate: lastReviewDate + newInterval * 24 * 60 * 60 * 1000,
    mastered
  }
}

export function initialSM2(): Omit<SM2Params, 'quality' | 'lastReviewDate'> {
  return {
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0
  }
}

export function calculateQuality(correctRate: number, pronunciationScore = 80): number {
  const baseQuality = Math.round(2 + correctRate * 3)
  const pronunciationBonus = pronunciationScore >= 80 ? 0 : -1
  return Math.max(0, Math.min(5, baseQuality + pronunciationBonus))
}

export function isDueForReview(nextReviewDate: number, now = Date.now()): boolean {
  return now >= nextReviewDate
}

export function getUrgency(nextReviewDate: number, _easeFactor: number, now = Date.now()): 'overdue' | 'due' | 'soon' | 'later' {
  const daysDiff = (nextReviewDate - now) / (24 * 60 * 60 * 1000)
  if (daysDiff < 0) return 'overdue'
  if (daysDiff <= 1) return 'due'
  if (daysDiff <= 3) return 'soon'
  return 'later'
}

export function estimateRetention(lastReviewDate: number, _easeFactor: number, now = Date.now()): number {
  const daysSinceReview = (now - lastReviewDate) / (24 * 60 * 60 * 1000)
  if (daysSinceReview <= 0) return 1.0
  const decayRate = 0.9 / (_easeFactor * 10)
  const retention = Math.exp(-decayRate * daysSinceReview)
  return Math.max(0, Math.min(1, retention))
}
