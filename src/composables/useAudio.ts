import { ref } from 'vue'
import type { WordEntry } from '@/types'

type Accent = 'uk' | 'us' | 'en'

const ACCENT_MAP: Record<Accent, string> = {
  uk: 'en-GB',
  us: 'en-US',
  en: 'en-US'
}

const isSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window

const isSpeaking = ref(false)

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  if (!isSupported) return null
  const voices = window.speechSynthesis.getVoices()
  const target = lang.toLowerCase()
  return (
    voices.find((voice) => voice.lang.toLowerCase() === target) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith(target.slice(0, 2))) ||
    null
  )
}

function buildUtterance(text: string, rate: number, accent: Accent): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = rate
  utterance.pitch = 1.0
  utterance.lang = ACCENT_MAP[accent]
  const voice = pickVoice(utterance.lang)
  if (voice) {
    utterance.voice = voice
  }
  utterance.onstart = () => {
    isSpeaking.value = true
  }
  utterance.onend = () => {
    isSpeaking.value = false
  }
  utterance.onerror = () => {
    isSpeaking.value = false
  }
  return utterance
}

export function playText(text: string, rate: number = 1.0, accent: Accent = 'us'): void {
  if (!isSupported) return
  if (!text) return

  window.speechSynthesis.cancel()
  const utterance = buildUtterance(text, rate, accent)
  window.speechSynthesis.speak(utterance)
}

export function stopAudio(): void {
  if (!isSupported) return
  window.speechSynthesis.cancel()
  isSpeaking.value = false
}

export function playWord(word: WordEntry, type: Accent = 'us', rate: number = 1.0): void {
  const audioUrl = type === 'uk' ? word.audioUrlUK : word.audioUrlUS

  if (audioUrl) {
    stopAudio()
    const audio = new Audio(audioUrl)
    audio.playbackRate = rate
    isSpeaking.value = true
    audio.onended = () => {
      isSpeaking.value = false
    }
    audio.onerror = () => {
      isSpeaking.value = false
      playText(word.word, rate, type)
    }
    void audio.play().catch(() => {
      isSpeaking.value = false
      playText(word.word, rate, type)
    })
    return
  }

  playText(word.word, rate, type)
}

export function useAudio() {
  return {
    isSpeaking,
    isSupported,
    playText,
    stopAudio,
    playWord
  }
}
