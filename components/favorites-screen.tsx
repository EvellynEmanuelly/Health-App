"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, Heart, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedTips, getTranslatedCategory } from "@/lib/translated-health-data"
import type { Tip } from "@/types/health"

interface FavoritesScreenProps {
  favorites: string[]
  onTipSelect: (tip: Tip) => void
  onToggleFavorite: (tipId: string) => void
}

export function FavoritesScreen({ favorites, onTipSelect, onToggleFavorite }: FavoritesScreenProps) {
  const { t, language } = useLanguage()
  const allTips = getTranslatedTips(language)
  const favoriteTips = allTips.filter((tip: Tip) => favorites.includes(tip.id))

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-8 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
            <Star className="h-6 w-6 fill-amber-300 text-amber-300" />
          </div>
        </div>
        <div className="relative mt-5">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{t.favoritesScreenTitle}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{t.favoritesScreenSubtitle}</p>
          {favoriteTips.length > 0 && (
            <Badge className="mt-3 rounded-full border-0 bg-white/20 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20">
              {favoriteTips.length}
            </Badge>
          )}
        </div>
      </header>

      <main className="px-5 pb-28 pt-6">
        {favoriteTips.length > 0 ? (
          <div className="space-y-3">
            {favoriteTips.map((tip: Tip) => {
              const categoryData = getTranslatedCategory(tip.category, language)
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
                    <div className={`${categoryData.color} flex h-12 w-12 shrink-0 items-center justify-center rounded-full`}>
                      {tip.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{tip.title}</h2>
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
                      aria-pressed={true}
                    >
                      <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                    </Button>
                    <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="rounded-3xl border-dashed border-sky-200 bg-white/70 py-0 shadow-none dark:border-slate-700 dark:bg-slate-900/70">
            <CardContent className="flex flex-col items-center px-6 py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-500 dark:bg-amber-500/15 dark:text-amber-300">
                <Heart className="h-8 w-8 fill-amber-200/60 dark:fill-amber-500/20" />
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{t.noFavoritesTitle}</h2>
              <p className="mt-1.5 max-w-xs text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.noFavoritesMessage}
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
