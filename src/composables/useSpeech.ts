import { ref, onMounted } from 'vue'
import type { SpeechScore, MispronouncedWord } from '@/types'

const SpeechRecognitionAPI =
  (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
    .SpeechRecognition ||
  (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
    .webkitSpeechRecognition

interface SpeechRecognitionLike {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: { resultIndex: number; results: Array<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

export function useSpeechRecognition() {
  const isSupported = !!SpeechRecognitionAPI
  const isListening = ref(false)
  const transcript = ref('')

  let recognition: SpeechRecognitionLike | null = null

  function init() {
    if (!isSupported || recognition || !SpeechRecognitionAPI) return

    recognition = new SpeechRecognitionAPI() as SpeechRecognitionLike
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let finalText = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          finalText += result[0].transcript
        }
      }
      if (finalText) {
        transcript.value = (transcript.value + finalText).trim()
      }
    }

    recognition.onerror = () => {
      isListening.value = false
    }

    recognition.onend = () => {
      isListening.value = false
    }
  }

  function start() {
    if (!recognition) return
    transcript.value = ''
    isListening.value = true
    try {
      recognition.start()
    } catch {
      isListening.value = false
    }
  }

  function stop() {
    if (!recognition) return
    try {
      recognition.stop()
    } catch {
      // ignore
    }
    isListening.value = false
  }

  onMounted(() => init())

  return {
    isSupported,
    isListening,
    transcript,
    start,
    stop
  }
}

interface SpeakOptions {
  rate?: number
  pitch?: number
  lang?: string
}

export function useSpeechSynthesis(text: string, options?: SpeakOptions) {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const isSpeaking = ref(false)
  let currentUtterance: SpeechSynthesisUtterance | null = null

  function speak(overrideText?: string, overrideOptions?: SpeakOptions) {
    if (!isSupported) return

    if (currentUtterance) {
      window.speechSynthesis.cancel()
    }

    const targetText = overrideText ?? text
    if (!targetText) return

    const utterance = new SpeechSynthesisUtterance(targetText)
    const merged = { ...options, ...overrideOptions }
    utterance.rate = merged.rate ?? 1.0
    utterance.pitch = merged.pitch ?? 1.0
    utterance.lang = merged.lang ?? 'en-US'

    utterance.onstart = () => {
      isSpeaking.value = true
    }
    utterance.onend = () => {
      isSpeaking.value = false
    }
    utterance.onerror = () => {
      isSpeaking.value = false
    }

    currentUtterance = utterance
    window.speechSynthesis.speak(utterance)
  }

  function stop() {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    isSpeaking.value = false
    currentUtterance = null
  }

  return {
    isSupported,
    isSpeaking,
    speak,
    stop
  }
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length

  const lenA = a.length
  const lenB = b.length
  const dp: number[] = new Array(lenB + 1)

  for (let j = 0; j <= lenB; j++) {
    dp[j] = j
  }

  for (let i = 1; i <= lenA; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= lenB; j++) {
      const temp = dp[j]
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev
      } else {
        dp[j] = Math.min(prev, dp[j - 1], dp[j]) + 1
      }
      prev = temp
    }
  }

  return dp[lenB]
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim()
}

export function evalPronunciation(expected: string, transcript: string): SpeechScore {
  const normalizedExpected = normalize(expected)
  const normalizedActual = normalize(transcript)

  const expectedWords = normalizedExpected ? normalizedExpected.split(' ') : []
  const actualWords = normalizedActual ? normalizedActual.split(' ') : []

  const distance = levenshtein(normalizedExpected, normalizedActual)
  const maxLen = Math.max(normalizedExpected.length, normalizedActual.length)
  const similarity = maxLen === 0 ? 1 : 1 - distance / maxLen

  let matchedWords = 0
  const mispronouncedWords: MispronouncedWord[] = []

  const minLen = Math.min(expectedWords.length, actualWords.length)
  for (let i = 0; i < minLen; i++) {
    const ew = expectedWords[i]
    const aw = actualWords[i]
    if (ew === aw) {
      matchedWords++
    } else {
      mispronouncedWords.push({
        word: ew,
        expected: ew,
        actual: aw,
        errorType: 'pronunciation'
      })
    }
  }

  for (let i = minLen; i < expectedWords.length; i++) {
    mispronouncedWords.push({
      word: expectedWords[i],
      expected: expectedWords[i],
      actual: '',
      errorType: 'omission'
    })
  }

  const completeness = expectedWords.length === 0 ? 100 : Math.round((matchedWords / expectedWords.length) * 100)
  const accuracy = Math.max(0, Math.min(100, Math.round(similarity * 100)))
  const fluency = Math.max(
    0,
    Math.min(
      100,
      Math.round((accuracy * 0.6 + completeness * 0.4) - Math.max(0, actualWords.length - expectedWords.length) * 3)
    )
  )
  const overall = Math.round((completeness + accuracy + fluency) / 3)

  return {
    overall,
    completeness,
    accuracy,
    fluency,
    stress: Math.round((accuracy + fluency) / 2),
    intonation: Math.round((completeness + fluency) / 2),
    mispronouncedWords
  }
}

export { evalPronunciation as evaluateSpeech }
