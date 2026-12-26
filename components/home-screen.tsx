"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, Star, Settings, Phone, ChevronRight, UserRound } from "lucide-react"
import { ProfileAvatar } from "@/components/profile-screen"
import type { Profile } from "@/lib/profiles"
import { ThemeToggle } from "@/components/theme-toggle"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory, getTranslatedTips } from "@/lib/translated-health-data"
import type { Category, Tip } from "@/types/health"

interface HomeScreenProps {
  onCategorySelect: (category: Category) => void
  onTipSelect: (tip: Tip) => void
  onSearchClick?: () => void
  onSettingsClick?: () => void
  onEmergencyClick?: () => void
  favorites: string[]
  onToggleFavorite: (tipId: string) => void
  activeProfile: Profile | null
  isGuest: boolean
}

const categoryStyles: Partial<Record<Category, string>> = {
  "primeiros-socorros": "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
  "doencas-comuns": "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
}

export function HomeScreen({
  onCategorySelect,
  onTipSelect,
  onSearchClick,
  onSettingsClick,
  onEmergencyClick,
  favorites,
  onToggleFavorite,
  activeProfile,
  isGuest,
}: HomeScreenProps) {
  const { t, language } = useLanguage()
  const allTips = getTranslatedTips(language)
  const quickAccessTips = allTips.slice(0, 3)

  const mainCategories = ["primeiros-socorros", "doencas-comuns"] as Category[]

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-12 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
              <Heart className="h-6 w-6 fill-white/20 text-white" />
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="rounded-full bg-white/90 shadow-sm">
              <ThemeToggle />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onSettingsClick}
              className="h-10 w-10 rounded-full bg-white/15 p-0 text-white ring-1 ring-white/25 hover:bg-white/25 hover:text-white"
              aria-label={t.settings}
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="relative mt-5 flex items-center gap-3">
          {activeProfile ? (
            <ProfileAvatar color={activeProfile.color} icon={activeProfile.icon} size="sm" />
          ) : (
            <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/30">
              <UserRound className="h-5 w-5" />
            </div>
          )}
          <p className="min-w-0 truncate text-lg font-bold leading-tight">
            {t.greeting}, {isGuest || !activeProfile ? t.guest.toLowerCase() : activeProfile.name}
          </p>
        </div>
        <div className="relative mt-4">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{t.appTitle}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{t.appSubtitle}</p>
        </div>
      </header>

      {/* Search Field */}
      <div className="relative z-10 -mt-7 px-5">
        <div className="relative">
          <Input
            placeholder={t.searchPlaceholder}
            className="h-14 w-full cursor-pointer rounded-full border-white bg-white pl-12 pr-5 text-[15px] text-slate-900 shadow-lg shadow-sky-900/10 placeholder:text-slate-500 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400"
            readOnly
            onClick={onSearchClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onSearchClick?.()
              }
            }}
            aria-label={t.search}
          />
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sky-600 dark:text-sky-400" />
        </div>
      </div>

      <main className="space-y-8 px-5 pt-7">
        <section aria-labelledby="home-emergency-title">
          <h2 id="home-emergency-title" className="mb-3 text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {t.emergencyNumbers}
          </h2>
          <Card
            className="cursor-pointer rounded-3xl border-0 bg-gradient-to-r from-red-500 to-rose-500 py-0 text-white shadow-lg shadow-red-500/20 transition hover:shadow-xl hover:shadow-red-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:from-red-600 dark:to-rose-600 dark:focus-visible:ring-offset-slate-950"
            onClick={onEmergencyClick}
            role="button"
            tabIndex={0}
            aria-label={t.emergencyNumbers}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onEmergencyClick?.()
              }
            }}
          >
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-bold leading-snug">{t.emergencyNumbers}</p>
                  <p className="mt-0.5 text-sm leading-snug text-red-50">{t.emergencyDescription}</p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="home-categories-title">
          <h2 id="home-categories-title" className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {t.mainCategories}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {mainCategories.map((key) => {
              const category = getTranslatedCategory(key, language)
              return (
                <Button
                  key={key}
                  variant="outline"
                  className="h-auto min-h-44 items-stretch whitespace-normal rounded-3xl border-slate-100 bg-white p-4 text-left shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:shadow-sky-900/10 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-900"
                  onClick={() => onCategorySelect(key)}
                >
                  <span className="flex h-full w-full flex-col items-start">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${categoryStyles[key] ?? category.color}`}
                    >
                      {category.icon}
                    </span>
                    <span className="mt-4 block text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
                      {category.title}
                    </span>
                    <span className="mt-1 mb-5 line-clamp-3 block text-[13px] font-normal leading-snug text-slate-600 dark:text-slate-300">
                      {category.description}
                    </span>
                    <Badge
                      variant="secondary"
                      className="mt-auto rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                    >
                      {category.tips.length}
                    </Badge>
                  </span>
                </Button>
              )
            })}
          </div>

          <p className="px-2 pt-3 text-center text-[13px] leading-snug text-slate-500 dark:text-slate-400">
            {t.categoriesAccess}
          </p>
        </section>

        {/* Quick Access Tips */}
        <section aria-labelledby="home-featured-title" className="pb-24">
          <h2 id="home-featured-title" className="mb-3 text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {t.featuredTips}
          </h2>
          <div className="space-y-3">
            {quickAccessTips.map((tip: Tip) => {
              const categoryData = getTranslatedCategory(tip.category, language)
              const isFavorite = favorites.includes(tip.id)
              return (
                <Card
                  key={tip.id}
                  className="cursor-pointer rounded-3xl border-slate-100 bg-white py-0 shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-sky-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:ring-offset-slate-950"
                  onClick={() => onTipSelect(tip)}
                  role="button"
                  tabIndex={0}
                  aria-label={tip.title}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      onTipSelect(tip)
                    }
                  }}
                >
                  <CardContent className="flex items-center gap-3.5 p-4">
                    <div className={`${categoryStyles[tip.category] ?? categoryData.color} shrink-0 rounded-2xl p-2.5`}>
                      {tip.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{tip.title}</h3>
                      <p className="mt-0.5 text-pretty text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                        {tip.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavorite(tip.id)
                      }}
                      className="h-11 w-11 shrink-0 rounded-full p-0 text-slate-400 hover:bg-amber-50 hover:text-amber-500 dark:hover:bg-amber-500/10"
                      aria-label={t.favorites}
                      aria-pressed={isFavorite}
                    >
                      <Star className={`h-5 w-5 ${isFavorite ? "fill-amber-400 text-amber-400" : ""}`} />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
