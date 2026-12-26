"use client"

import { useState, useEffect, type ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Contrast,
  Eye,
  Heart,
  Info,
  Languages,
  Palette,
  Phone,
  RotateCcw,
  Settings,
  Trash2,
  Type,
  Volume2,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProfileAvatar } from "@/components/profile-screen"
import type { Profile } from "@/lib/profiles"
import { useLanguage } from "@/hooks/use-language"
import type { Language } from "@/lib/translations"
import {
  BRIGHTNESS_DEFAULT,
  BRIGHTNESS_KEY,
  BRIGHTNESS_MAX,
  BRIGHTNESS_MIN,
  FONT_SIZE_DEFAULT,
  FONT_SIZE_KEY,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  VOICE_KEY,
  applyBrightness,
  applyFontSize,
  notifyAccessibilityChange,
  readBrightness,
  readFontSize,
  readVoiceEnabled,
} from "@/lib/accessibility"

interface SettingsScreenProps {
  onBack: () => void
  initialView?: "main" | "accessibility" | "emergency" | "about" | "language"
  activeProfile?: Profile | null
  isGuest?: boolean
  onSignOut?: () => void
  profiles?: Profile[]
  onDeleteProfile?: (profileId: string) => void
}

const pageClass =
  "min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900"
const cardClass =
  "rounded-3xl border-slate-100 bg-white py-0 shadow-sm shadow-sky-900/5 dark:border-slate-800 dark:bg-slate-900"
const sliderClass =
  "w-full [&_[data-slot=slider-track]]:bg-sky-100 dark:[&_[data-slot=slider-track]]:bg-slate-700 [&_[data-slot=slider-range]]:bg-sky-600 dark:[&_[data-slot=slider-range]]:bg-sky-500 [&_[data-slot=slider-thumb]]:border-sky-600 dark:[&_[data-slot=slider-thumb]]:border-sky-400 dark:[&_[data-slot=slider-thumb]]:bg-slate-900"

function ScreenHeader({
  title,
  subtitle,
  icon,
  onBack,
  backLabel,
}: {
  title: string
  subtitle: string
  icon: ReactNode
  onBack: () => void
  backLabel: string
}) {
  return (
    <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-8 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
      <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
      <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
      <div className="relative flex items-start justify-between gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="h-11 w-11 shrink-0 rounded-full bg-white/15 p-0 text-white ring-1 ring-white/25 hover:bg-white/25 hover:text-white"
          aria-label={backLabel}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
          {icon}
        </div>
      </div>
      <div className="relative mt-5">
        <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{title}</h1>
        <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{subtitle}</p>
      </div>
    </header>
  )
}

function SettingRow({
  icon,
  iconClass,
  title,
  description,
  children,
  onClick,
}: {
  icon: ReactNode
  iconClass: string
  title: string
  description: string
  children?: ReactNode
  onClick?: () => void
}) {
  const content = (
    <>
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconClass}`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{title}</p>
        <p className="mt-0.5 text-pretty text-[13px] leading-snug text-slate-600 dark:text-slate-300">{description}</p>
      </div>
      {children}
    </>
  )
  if (!onClick) return <div className="flex items-center gap-3.5 p-4">{content}</div>
  return (
    <div
      className="flex cursor-pointer items-center gap-3.5 rounded-3xl p-4 transition hover:bg-sky-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:hover:bg-slate-800/70"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick()
        }
      }}
    >
      {content}
      <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
    </div>
  )
}

export function SettingsScreen({ onBack, initialView = "main", activeProfile = null, isGuest = false, onSignOut, profiles = [], onDeleteProfile }: SettingsScreenProps) {
  const [currentView, setCurrentView] = useState<"main" | "accessibility" | "emergency" | "about" | "language">(initialView)
  const [profileToDelete, setProfileToDelete] = useState<Profile | null>(null)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    setCurrentView(initialView)
  }, [initialView])

  const [fontSize, setFontSize] = useState([FONT_SIZE_DEFAULT])
  const [contrast, setContrast] = useState([BRIGHTNESS_DEFAULT])
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Load saved settings (validated and clamped) and apply them right away,
  // including brightness, which previously was only applied on slider change.
  useEffect(() => {
    const savedFontSize = readFontSize()
    const savedBrightness = readBrightness()
    setFontSize([savedFontSize])
    setContrast([savedBrightness])
    setVoiceEnabled(readVoiceEnabled())
    applyFontSize(savedFontSize)
    applyBrightness(savedBrightness)
    setLoaded(true)
  }, [])

  // Persist only after loading, so defaults never overwrite saved values.
  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize[0].toString())
    } catch {}
    applyFontSize(fontSize[0])
  }, [fontSize, loaded])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(BRIGHTNESS_KEY, contrast[0].toString())
    } catch {}
    applyBrightness(contrast[0])
  }, [contrast, loaded])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(VOICE_KEY, JSON.stringify(voiceEnabled))
    } catch {}
    // Let the app shell start/stop voice reading on every screen.
    notifyAccessibilityChange()
  }, [voiceEnabled, loaded])

  if (currentView === "language") {
    const languages = [
      { code: "pt" as Language, name: "Português", flag: "🇧🇷" },
      { code: "es" as Language, name: "Español", flag: "🇪🇸" },
      { code: "en" as Language, name: "English", flag: "🇺🇸" },
    ]

    return (
      <div className={pageClass}>
        <ScreenHeader
          title={t.language}
          subtitle={t.languageDescription}
          icon={<Languages className="h-6 w-6 text-white" />}
          onBack={() => setCurrentView("main")}
          backLabel={t.back}
        />
        <main className="space-y-3 px-5 pb-28 pt-6">
          {languages.map((lang) => {
            const selected = language === lang.code
            return (
              <Card
                key={lang.code}
                className={`cursor-pointer rounded-3xl py-0 shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
                  selected
                    ? "border-sky-300 bg-sky-50 ring-1 ring-sky-300 dark:border-sky-500/50 dark:bg-sky-500/10 dark:ring-sky-500/50"
                    : "border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
                onClick={() => setLanguage(lang.code)}
                role="button"
                tabIndex={0}
                aria-label={lang.name}
                aria-pressed={selected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setLanguage(lang.code)
                  }
                }}
              >
                <CardContent className="flex items-center gap-3.5 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-2xl dark:bg-sky-500/15">
                    <span aria-hidden="true">{lang.flag}</span>
                  </div>
                  <p className="min-w-0 flex-1 text-[15px] font-semibold text-slate-900 dark:text-white">{lang.name}</p>
                  {selected && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-white dark:bg-sky-500">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </main>
      </div>
    )
  }

  if (currentView === "accessibility") {
    return (
      <div className={pageClass}>
        <ScreenHeader
          title={t.accessibilityTitle}
          subtitle={t.accessibilitySubtitle}
          icon={<Eye className="h-6 w-6 text-white" />}
          onBack={() => setCurrentView("main")}
          backLabel={t.back}
        />
        <main className="space-y-4 px-5 pb-28 pt-6">
          <Card className={cardClass}>
            <CardContent className="divide-y divide-slate-100 p-0 dark:divide-slate-800">
              <section className="p-5" aria-label={t.fontSize}>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                    <Type className="h-6 w-6" />
                  </div>
                  <h2 className="min-w-0 flex-1 text-[15px] font-semibold text-slate-900 dark:text-white">{t.fontSize}</h2>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                  >
                    {fontSize[0]}px
                  </Badge>
                </div>
                <div className="mt-4 px-1">
                  <Slider
                    value={fontSize}
                    onValueChange={setFontSize}
                    max={FONT_SIZE_MAX}
                    min={FONT_SIZE_MIN}
                    step={1}
                    className={sliderClass}
                    aria-label={t.fontSize}
                  />
                </div>
                <p className="mt-2 text-[13px] text-slate-500 dark:text-slate-400">
                  {t.currentSize}: {fontSize[0]}px
                </p>
              </section>

              <section className="p-5" aria-label={t.brightness}>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                    <Contrast className="h-6 w-6" />
                  </div>
                  <h2 className="min-w-0 flex-1 text-[15px] font-semibold text-slate-900 dark:text-white">{t.brightness}</h2>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                  >
                    {contrast[0]}%
                  </Badge>
                </div>
                <div className="mt-4 px-1">
                  <Slider
                    value={contrast}
                    onValueChange={setContrast}
                    max={BRIGHTNESS_MAX}
                    min={BRIGHTNESS_MIN}
                    step={10}
                    className={sliderClass}
                    aria-label={t.brightness}
                  />
                </div>
                <p className="mt-2 text-[13px] text-slate-500 dark:text-slate-400">
                  {t.brightnessValue}: {contrast[0]}%
                </p>
              </section>

              <section className="flex items-center gap-3.5 p-5" aria-label={t.voiceReading}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300">
                  <Volume2 className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{t.voiceReading}</h2>
                  <p className="mt-0.5 text-pretty text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                    {t.voiceReadingDescription}
                  </p>
                </div>
                <Switch
                  checked={voiceEnabled}
                  onCheckedChange={setVoiceEnabled}
                  aria-label={t.voiceReading}
                  className="data-[state=checked]:bg-sky-600 dark:data-[state=checked]:bg-sky-500"
                />
              </section>
            </CardContent>
          </Card>

          <Card className={cardClass}>
            <CardContent className="space-y-3 p-5">
              <Button
                onClick={() => {
                  setFontSize([FONT_SIZE_DEFAULT])
                  setContrast([BRIGHTNESS_DEFAULT])
                  setVoiceEnabled(false)
                }}
                variant="outline"
                className="h-12 w-full rounded-full border-sky-200 bg-sky-50 font-semibold text-sky-700 hover:bg-sky-100 hover:text-sky-800 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-slate-700 dark:hover:text-sky-200"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                {t.restoreDefaults}
              </Button>
              <p className="text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.voiceTip}</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (currentView === "emergency") {
    return (
      <div className={pageClass}>
        <ScreenHeader
          title={t.emergencyNumbersTitle}
          subtitle={t.emergencyNumbersDescription}
          icon={<Phone className="h-6 w-6 text-white" />}
          onBack={() => (initialView === "emergency" ? onBack() : setCurrentView("main"))}
          backLabel={t.back}
        />
        <main className="space-y-3 px-5 pb-28 pt-6">
          {[
            { name: t.samu, number: "192", description: t.samuDescription },
            { name: t.firefighters, number: "193", description: t.firefightersDescription },
            { name: t.militaryPolice, number: "190", description: t.militaryPoliceDescription },
            { name: t.civilPolice, number: "197", description: t.civilPoliceDescription },
            { name: t.civilDefense, number: "199", description: t.civilDefenseDescription },
            {
              name: t.toxicologyCenter,
              number: "0800 722 6001",
              description: t.toxicologyCenterDescription,
            },
          ].map((contact) => (
            <Card key={contact.number} className={cardClass}>
              <CardContent className="flex items-center gap-3.5 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{contact.name}</p>
                  <p className="text-xl font-bold leading-tight tracking-tight text-red-600 dark:text-red-400">
                    {contact.number}
                  </p>
                  <p className="mt-0.5 text-pretty text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                    {contact.description}
                  </p>
                </div>
                <Button
                  size="sm"
                  className="h-12 w-12 shrink-0 rounded-full bg-green-600 p-0 text-white shadow-md shadow-green-600/25 hover:bg-green-700 focus-visible:ring-green-600 dark:bg-green-500 dark:hover:bg-green-400"
                  asChild
                >
                  <a href={`tel:${contact.number.replace(/\s/g, "")}`} aria-label={`${contact.name}: ${contact.number}`}>
                    <Phone className="h-5 w-5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </main>
      </div>
    )
  }

  if (currentView === "about") {
    const sections = [
      { title: t.extensionProject, description: t.extensionProjectDescription },
      { title: t.developmentTeam, description: t.developmentTeamDescription },
      { title: t.objective, description: t.objectiveDescription },
      { title: t.credits, description: t.creditsDescription },
    ]
    return (
      <div className={pageClass}>
        <ScreenHeader
          title={t.aboutTitle}
          subtitle={t.aboutSubtitle}
          icon={<Info className="h-6 w-6 text-white" />}
          onBack={() => setCurrentView("main")}
          backLabel={t.back}
        />
        <main className="px-5 pb-28 pt-6">
          <Card className={cardClass}>
            <CardContent className="p-0">
              <div className="flex flex-col items-center px-6 pb-5 pt-7 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 text-white shadow-lg shadow-sky-600/25 dark:from-sky-700 dark:via-blue-800 dark:to-cyan-700">
                  <Heart className="h-8 w-8 fill-white/20" />
                </div>
                <p className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white">{t.appTitle}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.appSubtitle}</p>
                <Badge
                  variant="secondary"
                  className="mt-3 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                >
                  {t.version} 2.2.2
                </Badge>
              </div>
              <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                {sections.map((section) => (
                  <section key={section.title} className="px-6 py-4">
                    <h2 className="text-[15px] font-semibold text-slate-900 dark:text-white">{section.title}</h2>
                    <p className="mt-1 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {section.description}
                    </p>
                  </section>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className={pageClass}>
      <ScreenHeader
        title={t.settingsTitle}
        subtitle={t.settingsSubtitle}
        icon={<Settings className="h-6 w-6 text-white" />}
        onBack={onBack}
        backLabel={t.back}
      />
      <main className="space-y-4 px-5 pb-28 pt-6">
        {onSignOut && (
          <Card className={cardClass}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3.5">
                {activeProfile ? (
                  <ProfileAvatar color={activeProfile.color} icon={activeProfile.icon} />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                    <Settings className="h-7 w-7" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-300">{t.currentProfile}</p>
                  <p className="truncate text-[15px] font-bold text-slate-900 dark:text-white">{activeProfile ? activeProfile.name : t.guest}</p>
                  <p className="mt-0.5 text-pretty text-[13px] leading-snug text-slate-600 dark:text-slate-300">{t.profileLocalOnly}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2.5">
                <button type="button" onClick={onSignOut} className="flex-1 rounded-full bg-sky-600 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/25 transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:bg-sky-500 dark:hover:bg-sky-400 dark:focus-visible:ring-offset-slate-900">{t.switchProfile}</button>
                <button type="button" onClick={onSignOut} className="flex-1 rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:focus-visible:ring-offset-slate-900">{t.signOut}</button>
              </div>
              {onDeleteProfile && profiles.length > 0 && (
                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-300">{t.manageProfiles}</p>
                  <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
                    {profiles.map((profile) => (
                      <li key={profile.id} className="flex items-center gap-3 py-2.5">
                        <ProfileAvatar color={profile.color} icon={profile.icon} size="sm" />
                        <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-slate-900 dark:text-white">{profile.name}</span>
                        <button
                          type="button"
                          onClick={() => setProfileToDelete(profile)}
                          aria-label={`${t.deleteProfile}: ${profile.name}`}
                          className="flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-red-50 px-3.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20 dark:focus-visible:ring-offset-slate-900"
                        >
                          <Trash2 className="h-4 w-4" />
                          {t.delete}
                        </button>
                      </li>
                    ))}
                  </ul>
                  {profileToDelete && (
                    <div role="alertdialog" aria-label={t.confirmDeleteProfile.replace("{name}", profileToDelete.name)} className="mt-3 rounded-3xl bg-red-50 p-4 ring-1 ring-red-100 dark:bg-red-500/10 dark:ring-red-500/20">
                      <p className="text-[15px] font-bold text-slate-900 dark:text-white">{t.confirmDeleteProfile.replace("{name}", profileToDelete.name)}</p>
                      <p className="mt-1 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.confirmDeleteProfileDescription}</p>
                      <div className="mt-3.5 flex gap-2.5">
                        <button type="button" onClick={() => setProfileToDelete(null)} className="flex-1 rounded-full bg-white py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700 dark:focus-visible:ring-offset-slate-900">{t.cancel}</button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteProfile(profileToDelete.id)
                            setProfileToDelete(null)
                          }}
                          className="flex-1 rounded-full bg-red-600 py-3 text-sm font-bold text-white shadow-md shadow-red-600/25 transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                        >
                          {t.deleteProfile}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}
        <Card className={cardClass}>
          <CardContent className="divide-y divide-slate-100 p-0 dark:divide-slate-800">
            <SettingRow
              icon={<Palette className="h-6 w-6" />}
              iconClass="bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"
              title={t.theme}
              description={t.themeDescription}
            >
              <div className="shrink-0 rounded-full bg-sky-50 ring-1 ring-sky-100 dark:bg-slate-800 dark:ring-slate-700 [&_button]:h-11 [&_button]:w-11 [&_button]:rounded-full">
                <ThemeToggle />
              </div>
            </SettingRow>
            <SettingRow
              icon={<Languages className="h-6 w-6" />}
              iconClass="bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300"
              title={t.language}
              description={t.languageDescription}
              onClick={() => setCurrentView("language")}
            />
          </CardContent>
        </Card>

        <Card className={cardClass}>
          <CardContent className="p-0">
            <SettingRow
              icon={<Eye className="h-6 w-6" />}
              iconClass="bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300"
              title={t.accessibility}
              description={t.accessibilityDescription}
              onClick={() => setCurrentView("accessibility")}
            />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 bg-gradient-to-r from-red-500 to-rose-500 py-0 text-white shadow-lg shadow-red-500/20 dark:from-red-600 dark:to-rose-600">
          <CardContent className="p-0">
            <div
              className="flex cursor-pointer items-center gap-3.5 rounded-3xl p-4 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setCurrentView("emergency")}
              role="button"
              tabIndex={0}
              aria-label={t.emergencyNumbersTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setCurrentView("emergency")
                }
              }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30">
                <Phone className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold leading-snug">{t.emergencyNumbersTitle}</p>
                <p className="mt-0.5 text-pretty text-[13px] leading-snug text-red-50">{t.emergencyNumbersDescription}</p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={cardClass}>
          <CardContent className="p-0">
            <SettingRow
              icon={<Info className="h-6 w-6" />}
              iconClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
              title={t.aboutApp}
              description={t.aboutAppDescription}
              onClick={() => setCurrentView("about")}
            />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
