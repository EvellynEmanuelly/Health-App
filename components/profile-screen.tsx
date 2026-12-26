"use client"

import { useState } from "react"
import { Heart, Leaf, Moon, Plus, Smile, Star, Sun, UserRound } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import {
  AVATAR_COLORS,
  AVATAR_COLOR_CLASSES,
  AVATAR_ICONS,
  type AvatarColor,
  type AvatarIcon,
  type Profile,
} from "@/lib/profiles"

const ICON_COMPONENTS: Record<AvatarIcon, typeof Heart> = {
  heart: Heart,
  star: Star,
  smile: Smile,
  leaf: Leaf,
  sun: Sun,
  moon: Moon,
}

export function ProfileAvatar({
  color,
  icon,
  size = "md",
}: {
  color: AvatarColor
  icon: AvatarIcon
  size?: "sm" | "md" | "lg"
}) {
  const Icon = ICON_COMPONENTS[icon]
  const box = size === "lg" ? "h-20 w-20" : size === "sm" ? "h-10 w-10" : "h-14 w-14"
  const glyph = size === "lg" ? "h-10 w-10" : size === "sm" ? "h-5 w-5" : "h-7 w-7"
  return (
    <div
      aria-hidden="true"
      className={`flex ${box} shrink-0 items-center justify-center rounded-full text-white shadow-md ${AVATAR_COLOR_CLASSES[color]}`}
    >
      <Icon className={glyph} />
    </div>
  )
}

interface ProfileScreenProps {
  profiles: Profile[]
  onSelect: (profile: Profile) => void
  onCreate: (name: string, color: AvatarColor, icon: AvatarIcon) => void
  onGuest: () => void
}

export function ProfileScreen({ profiles, onSelect, onCreate, onGuest }: ProfileScreenProps) {
  const { t } = useLanguage()
  const [creating, setCreating] = useState(profiles.length === 0)
  const [name, setName] = useState("")
  const [color, setColor] = useState<AvatarColor>("sky")
  const [icon, setIcon] = useState<AvatarIcon>("heart")
  const canCreate = name.trim().length > 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-10 pt-10 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
            <Heart className="h-6 w-6" />
          </div>
        </div>
        <div className="relative mt-5">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{t.whoIsUsing}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{t.profileLocalOnly}</p>
        </div>
      </header>

      <main className="space-y-4 px-5 pb-10 pt-6">
        {profiles.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {profiles.map((profile) => (
              <button
                key={profile.id}
                type="button"
                onClick={() => onSelect(profile)}
                className="flex flex-col items-center gap-2 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:ring-offset-slate-950"
                aria-label={profile.name}
              >
                <ProfileAvatar color={profile.color} icon={profile.icon} />
                <span className="w-full truncate text-center text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {creating ? (
          <section
            aria-label={t.createProfile}
            className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm shadow-sky-900/5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-col items-center gap-3">
              <ProfileAvatar color={color} icon={icon} size="lg" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{t.createProfile}</h2>
            </div>
            <label className="mt-4 block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="profile-name">
              {t.profileName}
            </label>
            <input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 30))}
              placeholder={t.profileNamePlaceholder}
              autoComplete="off"
              className="mt-1.5 w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">{t.profileColor}</p>
            <div className="mt-2 flex flex-wrap gap-2.5">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={c}
                  aria-pressed={color === c}
                  className={`h-11 w-11 rounded-full ${AVATAR_COLOR_CLASSES[c]} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                    color === c ? "ring-2 ring-sky-600 ring-offset-2 dark:ring-sky-400 dark:ring-offset-slate-900" : ""
                  }`}
                />
              ))}
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">{t.profileIcon}</p>
            <div className="mt-2 flex flex-wrap gap-2.5">
              {AVATAR_ICONS.map((i) => {
                const Icon = ICON_COMPONENTS[i]
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIcon(i)}
                    aria-label={i}
                    aria-pressed={icon === i}
                    className={`flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                      icon === i
                        ? "bg-sky-600 text-white dark:bg-sky-500"
                        : "bg-sky-50 text-sky-600 dark:bg-slate-800 dark:text-sky-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              disabled={!canCreate}
              onClick={() => canCreate && onCreate(name, color, icon)}
              className="mt-5 w-full rounded-full bg-sky-600 py-3.5 text-[15px] font-bold text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-500 dark:hover:bg-sky-400 dark:focus-visible:ring-offset-slate-900"
            >
              {t.createAndEnter}
            </button>
            {profiles.length > 0 && (
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="mt-2 w-full rounded-full py-2.5 text-sm font-semibold text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-slate-300"
              >
                {t.back}
              </button>
            )}
          </section>
        ) : (
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-dashed border-sky-300 bg-white/60 py-3.5 text-[15px] font-bold text-sky-700 transition hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-sky-500/40 dark:bg-slate-900/60 dark:text-sky-300 dark:hover:bg-slate-900 dark:focus-visible:ring-offset-slate-950"
          >
            <Plus className="h-5 w-5" />
            {t.createProfile}
          </button>
        )}

        <button
          type="button"
          onClick={onGuest}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[15px] font-semibold text-slate-700 shadow-sm shadow-sky-900/5 ring-1 ring-slate-100 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-slate-800 dark:focus-visible:ring-offset-slate-950"
        >
          <UserRound className="h-5 w-5 text-sky-600 dark:text-sky-300" />
          {t.enterAsGuest}
        </button>
      </main>
    </div>
  )
}
