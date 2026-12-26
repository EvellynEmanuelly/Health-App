"use client"

import { Button } from "@/components/ui/button"
import { Home, Grid3X3, Search, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import type { Screen } from "@/types/health"

interface BottomNavigationProps {
  currentScreen: Screen
  onScreenChange: (screen: Screen) => void
}

export function BottomNavigation({ currentScreen, onScreenChange }: BottomNavigationProps) {
  const { t } = useLanguage()

  const items = [
    {
      screen: "home" as Screen,
      label: t.home,
      icon: Home,
      active: currentScreen === "home",
    },
    {
      screen: "categories-list" as Screen,
      label: t.categories,
      icon: Grid3X3,
      active: currentScreen === "categories-list" || currentScreen === "category",
    },
    {
      screen: "search" as Screen,
      label: t.search,
      icon: Search,
      active: currentScreen === "search",
    },
    {
      screen: "favorites" as Screen,
      label: t.favorites,
      icon: Star,
      active: currentScreen === "favorites",
    },
  ]

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] left-1/2 z-20 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-full border border-white/70 bg-white/95 p-1.5 shadow-xl shadow-sky-900/15 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/95 dark:shadow-black/40"
    >
      <div className="grid grid-cols-4 gap-1">
        {items.map(({ screen, label, icon: Icon, active }) => (
          <Button
            key={screen}
            variant="ghost"
            size="sm"
            onClick={() => onScreenChange(screen)}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "h-14 min-w-0 flex-col gap-1 rounded-full bg-sky-600 px-1 py-2 text-white shadow-md shadow-sky-600/25 hover:bg-sky-600 hover:text-white dark:bg-sky-500 dark:hover:bg-sky-500"
                : "h-14 min-w-0 flex-col gap-1 rounded-full px-1 py-2 text-slate-500 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-sky-300"
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="max-w-full truncate text-[11px] font-semibold leading-none">{label}</span>
          </Button>
        ))}
      </div>
    </nav>
  )
}
