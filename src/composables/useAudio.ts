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

// ==========================================================
// 检测当前是否运行在 Capacitor 原生环境
// ==========================================================
function isCapacitorNative(): boolean {
  return typeof window !== 'undefined' && (window as any).Capacitor !== undefined
}

// ==========================================================
// 浏览器 speechSynthesis 实现
// ==========================================================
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
  utterance.volume = 1.0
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

function playTextByBrowser(text: string, rate: number, accent: Accent): void {
  if (!isSupported) return
  if (!text) return
  window.speechSynthesis.cancel()
  const utterance = buildUtterance(text, rate, accent)
  window.speechSynthesis.speak(utterance)
}

// ==========================================================
// Capacitor TTS 插件实现（用于 APK）
// ==========================================================
async function playTextByNative(text: string, rate: number, accent: Accent): Promise<boolean> {
  try {
    const { TextToSpeech } = await import('@capacitor-community/text-to-speech')

    // 先停止正在播放的内容
    try { await TextToSpeech.stop() } catch (_) { /* ignore */ }

    isSpeaking.value = true
    await TextToSpeech.speak({
      text,
      lang: ACCENT_MAP[accent],
      rate,
      pitch: 1.0,
      volume: 1.0
    })
    isSpeaking.value = false
    return true
  } catch (e) {
    isSpeaking.value = false
    return false
  }
}

// ==========================================================
// 统一对外 API：优先原生 TTS，回退浏览器 speechSynthesis
// ==========================================================
export function playText(text: string, rate: number = 1.0, accent: Accent = 'us'): void {
  if (!text) return

  // 在 Capacitor 原生环境优先用 TTS 插件
  if (isCapacitorNative()) {
    playTextByNative(text, rate, accent).then((ok) => {
      if (!ok) playTextByBrowser(text, rate, accent)
    })
    return
  }

  // 浏览器环境
  playTextByBrowser(text, rate, accent)
}

export function stopAudio(): void {
  // 停止原生 TTS
  if (isCapacitorNative()) {
    import('@capacitor-community/text-to-speech').then(({ TextToSpeech }) => {
      TextToSpeech.stop().catch(() => { /* ignore */ })
    }).catch(() => { /* ignore */ })
  }

  // 停止浏览器 TTS
  if (isSupported) {
    window.speechSynthesis.cancel()
  }

  isSpeaking.value = false
}

// ==========================================================
// 单词发音：优先有道 API（HTML5 Audio），失败回退语音合成
// ==========================================================
export function playWord(word: WordEntry, type: Accent = 'us', rate: number = 1.0): void {
  stopAudio()

  const youdaoType = type === 'uk' ? 1 : 2
  const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word.word)}&type=${youdaoType}`

  const audio = new Audio(youdaoUrl)
  audio.playbackRate = rate
  audio.crossOrigin = 'anonymous'
  isSpeaking.value = true

  // 设置超时保护：3 秒内音频没有加载成功就回退
  const fallbackTimer = window.setTimeout(() => {
    isSpeaking.value = false
    playText(word.word, rate, type)
  }, 3000)

  audio.onended = () => {
    window.clearTimeout(fallbackTimer)
    isSpeaking.value = false
  }
  audio.onerror = () => {
    window.clearTimeout(fallbackTimer)
    isSpeaking.value = false
    // 音频加载失败，立即回退到语音合成
    playText(word.word, rate, type)
  }
  audio.onloadeddata = () => {
    window.clearTimeout(fallbackTimer)
  }

  try {
    const playPromise = audio.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        window.clearTimeout(fallbackTimer)
        isSpeaking.value = false
        playText(word.word, rate, type)
      })
    }
  } catch {
    window.clearTimeout(fallbackTimer)
    isSpeaking.value = false
    playText(word.word, rate, type)
  }
}

// ==========================================================
// 例句朗读：用统一语音合成 API（在 APK 里会走 TTS 插件）
// ==========================================================
export function playSentence(sentence: string, rate: number = 0.9, accent: Accent = 'us'): void {
  playText(sentence, rate, accent)
}

export function useAudio() {
  return {
    isSpeaking,
    isSupported,
    playText,
    stopAudio,
    playWord,
    playSentence
  }
}
