"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, LayoutGrid } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedHealthData } from "@/lib/translated-health-data"
import type { Category } from "@/types/health"

interface CategoriesListScreenProps {
  onBack: () => void
  onCategorySelect: (category: Category) => void
}

export function CategoriesListScreen({ onBack, onCategorySelect }: CategoriesListScreenProps) {
  const { t, language } = useLanguage()
  const translatedHealthData = getTranslatedHealthData(language)

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-8 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 shrink-0 rounded-full bg-white/15 p-0 text-white ring-1 ring-white/25 hover:bg-white/25 hover:text-white" aria-label={t.back}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
            <LayoutGrid className="h-6 w-6 text-white" />
          </div>
        </div>
        <div className="relative mt-5">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight">{t.categoriesListTitle}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{t.categoriesListSubtitle}</p>
        </div>
      </header>

      <main className="px-5 pb-28 pt-6">
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(translatedHealthData).map(([key, category]) => (
            <Button
              key={key}
              variant="outline"
              className="h-auto min-h-44 items-stretch whitespace-normal rounded-3xl border-slate-100 bg-white p-4 text-left shadow-sm shadow-sky-900/5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:shadow-sky-900/10 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-900"
              onClick={() => onCategorySelect(key as Category)}
            >
              <span className="flex h-full w-full flex-col items-start">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${category.color}`}>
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
          ))}
        </div>
      </main>
    </div>
  )
}
