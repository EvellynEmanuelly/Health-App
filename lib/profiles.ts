// Local-only profiles: name + avatar, no PIN, no external account.
// Everything lives in localStorage on this device and is validated on read,
// same approach as favorites/accessibility (stage 1).

export const PROFILES_KEY = "health-app-profiles"
export const FAVORITES_BY_PROFILE_KEY = "health-app-favorites-by-profile"
export const LEGACY_FAVORITES_KEY = "health-app-favorites"
export const GUEST_ID = "guest"

export const AVATAR_COLORS = ["sky", "violet", "emerald", "amber", "rose", "cyan"] as const
export type AvatarColor = (typeof AVATAR_COLORS)[number]

export const AVATAR_ICONS = ["heart", "star", "smile", "leaf", "sun", "moon"] as const
export type AvatarIcon = (typeof AVATAR_ICONS)[number]

export interface Profile {
  id: string
  name: string
  color: AvatarColor
  icon: AvatarIcon
}

export const AVATAR_COLOR_CLASSES: Record<AvatarColor, string> = {
  sky: "bg-sky-500",
  violet: "bg-violet-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  cyan: "bg-cyan-500",
}

const MAX_PROFILES = 12
const MAX_NAME_LENGTH = 30

function isValidProfile(value: unknown): value is Profile {
  if (typeof value !== "object" || value === null) return false
  const p = value as Record<string, unknown>
  return (
    typeof p.id === "string" &&
    p.id.length > 0 &&
    p.id !== GUEST_ID &&
    typeof p.name === "string" &&
    p.name.trim().length > 0 &&
    p.name.length <= MAX_NAME_LENGTH &&
    (AVATAR_COLORS as readonly string[]).includes(p.color as string) &&
    (AVATAR_ICONS as readonly string[]).includes(p.icon as string)
  )
}

export function loadProfiles(): Profile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const seen = new Set<string>()
    return parsed
      .filter(isValidProfile)
      .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
      .slice(0, MAX_PROFILES)
      .map((p) => ({ ...p, name: p.name.trim() }))
  } catch {
    return []
  }
}

export function saveProfiles(profiles: Profile[]): void {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles.slice(0, MAX_PROFILES)))
  } catch {
    // Storage unavailable: profiles just won't persist.
  }
}

export function createProfile(name: string, color: AvatarColor, icon: AvatarIcon): Profile | null {
  const trimmed = name.trim().slice(0, MAX_NAME_LENGTH)
  if (!trimmed) return null
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `p-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  return { id, name: trimmed, color, icon }
}

function sanitizeIds(value: unknown, known: Set<string>): string[] {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((id): id is string => typeof id === "string" && known.has(id)))]
}

export type FavoritesByProfile = Record<string, string[]>

export function loadFavoritesByProfile(knownTipIds: Set<string>): FavoritesByProfile {
  try {
    const raw = localStorage.getItem(FAVORITES_BY_PROFILE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return {}
    const result: FavoritesByProfile = {}
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof key === "string" && key.length > 0) result[key] = sanitizeIds(value, knownTipIds)
    }
    return result
  } catch {
    return {}
  }
}

export function saveFavoritesByProfile(map: FavoritesByProfile): void {
  try {
    localStorage.setItem(FAVORITES_BY_PROFILE_KEY, JSON.stringify(map))
  } catch {
    // Storage unavailable: favorites just won't persist.
  }
}

// Favorites saved before profiles existed. They migrate to the first profile
// created, without loss; until then the legacy key is left untouched.
export function loadLegacyFavorites(knownTipIds: Set<string>): string[] {
  try {
    const raw = localStorage.getItem(LEGACY_FAVORITES_KEY)
    if (!raw) return []
    return sanitizeIds(JSON.parse(raw) as unknown, knownTipIds)
  } catch {
    return []
  }
}

export function clearLegacyFavorites(): void {
  try {
    localStorage.removeItem(LEGACY_FAVORITES_KEY)
  } catch {
    // ignore
  }
}
