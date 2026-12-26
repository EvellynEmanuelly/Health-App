// Accessibility preferences persisted in localStorage, validated on read so a
// corrupted or hand-edited value can never break the app or apply absurd values.
export const FONT_SIZE_KEY = "accessibility-font-size"
export const BRIGHTNESS_KEY = "accessibility-contrast"
export const VOICE_KEY = "accessibility-voice"
export const ACCESSIBILITY_EVENT = "health-accessibility-change"

export const FONT_SIZE_MIN = 12
export const FONT_SIZE_MAX = 24
export const FONT_SIZE_DEFAULT = 16
export const BRIGHTNESS_MIN = 50
export const BRIGHTNESS_MAX = 150
export const BRIGHTNESS_DEFAULT = 100

function readNumber(key: string, min: number, max: number, fallback: number): number {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    const value = Number.parseInt(raw, 10)
    if (!Number.isFinite(value)) return fallback
    return Math.min(max, Math.max(min, value))
  } catch {
    return fallback
  }
}

export function readFontSize(): number {
  return readNumber(FONT_SIZE_KEY, FONT_SIZE_MIN, FONT_SIZE_MAX, FONT_SIZE_DEFAULT)
}

export function readBrightness(): number {
  return readNumber(BRIGHTNESS_KEY, BRIGHTNESS_MIN, BRIGHTNESS_MAX, BRIGHTNESS_DEFAULT)
}

export function readVoiceEnabled(): boolean {
  try {
    return JSON.parse(localStorage.getItem(VOICE_KEY) ?? "false") === true
  } catch {
    return false
  }
}

export function applyFontSize(value: number) {
  document.documentElement.style.fontSize =
    value !== FONT_SIZE_DEFAULT ? `${value}px` : ""
}

export function applyBrightness(value: number) {
  document.documentElement.style.filter =
    value !== BRIGHTNESS_DEFAULT ? `brightness(${value}%)` : ""
}

/** Apply saved font size/brightness. Call on app start, not only in Settings. */
export function applySavedAccessibility() {
  applyFontSize(readFontSize())
  applyBrightness(readBrightness())
}

export function notifyAccessibilityChange() {
  window.dispatchEvent(new Event(ACCESSIBILITY_EVENT))
}
