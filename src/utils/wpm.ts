export interface WPMStats {
  wpm: number
  words: number
  timeSeconds: number
  cpm: number
  accuracy: number
}

export function calculateWPM(wordCount: number, timeSeconds: number): number {
  if (timeSeconds <= 0) return 0
  const minutes = timeSeconds / 60
  return Math.round(wordCount / minutes)
}

export function calculateStats(text: string, timeSeconds: number, errors = 0): WPMStats {
  const words = text.trim().split(/\s+/).filter(w => w.length > 0).length
  const chars = text.replace(/\s+/g, '').length
  const wpm = calculateWPM(words, timeSeconds)
  const cpm = timeSeconds > 0 ? Math.round((chars / timeSeconds) * 60) : 0
  const accuracy = words > 0 ? Math.max(0, Math.min(1, (words - errors) / words)) : 1
  return {
    wpm,
    words,
    timeSeconds,
    cpm,
    accuracy
  }
}

export function estimateReadingTime(wordCount: number, wpm = 150): number {
  return Math.ceil((wordCount / wpm) * 60)
}

export function gradeReadingSpeed(wpm: number, gradeLevel = 5): 'excellent' | 'good' | 'average' | 'slow' {
  const target = 100 + gradeLevel * 10
  if (wpm >= target * 1.3) return 'excellent'
  if (wpm >= target) return 'good'
  if (wpm >= target * 0.7) return 'average'
  return 'slow'
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function trackReadingSpeedHistory(entry: { wpm: number; date: number; lexile?: number }, history: { wpm: number; date: number; lexile?: number }[] = [], maxHistory = 30) {
  const newHistory = [...history, entry]
  if (newHistory.length > maxHistory) {
    newHistory.shift()
  }
  return newHistory
}

export function calculateProgressRate(history: { wpm: number }[]): number {
  if (history.length < 2) return 0
  const firstHalf = history.slice(0, Math.floor(history.length / 2))
  const secondHalf = history.slice(Math.floor(history.length / 2))
  const avgFirst = firstHalf.reduce((sum, h) => sum + h.wpm, 0) / firstHalf.length
  const avgSecond = secondHalf.reduce((sum, h) => sum + h.wpm, 0) / secondHalf.length
  if (avgFirst === 0) return 0
  return Math.round(((avgSecond - avgFirst) / avgFirst) * 100)
}
