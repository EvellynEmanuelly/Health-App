"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ChevronRight, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory } from "@/lib/translated-health-data"
import type { Category, Tip } from "@/types/health"

interface CategoryScreenProps {
  category: Category
  onBack: () => void
  onTipSelect: (tip: Tip) => void
  favorites: string[]
  onToggleFavorite: (tipId: string) => void
}

export function CategoryScreen({ category, onBack, onTipSelect, favorites, onToggleFavorite }: CategoryScreenProps) {
  const { language, t } = useLanguage()
  const categoryData = getTranslatedCategory(category, language)

  if (!categoryData) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-8 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 shrink-0 rounded-full bg-white/15 p-0 text-white ring-1 ring-white/25 hover:bg-white/25 hover:text-white" aria-label={t.back}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/30 backdrop-blur ${categoryData.color}`}>
            {categoryData.icon}
          </div>
        </div>
        <div className="relative mt-5">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{categoryData.title}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{categoryData.description}</p>
          <Badge className="mt-3 rounded-full border-0 bg-white/20 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20">
            {categoryData.tips.length}
          </Badge>
        </div>
      </header>

      <main className="space-y-3 px-5 pb-28 pt-6">
        {categoryData.tips.map((tip: Tip) => {
          const isFavorite = favorites.includes(tip.id)
          return (
            <div
              key={tip.id}
              role="button"
              tabIndex={0}
              aria-label={tip.title}
              className="cursor-pointer rounded-3xl border border-slate-100 bg-white p-4 shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-sky-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:ring-offset-slate-950"
              onClick={() => onTipSelect(tip)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onTipSelect(tip)
                }
              }}
            >
              <div className="flex items-center gap-3.5">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${categoryData.color}`}>
                  {tip.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{tip.title}</h2>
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
                <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
              </div>
            </div>
          )
        })}
      </main>
    </div>
  )
}
