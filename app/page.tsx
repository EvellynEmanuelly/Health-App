"use client"

import { useState, useEffect, useCallback } from "react"
import { HomeScreen } from "@/components/home-screen"
import { CategoryScreen } from "@/components/category-screen"
import { CategoriesListScreen } from "@/components/categories-list-screen"
import { DetailScreen } from "@/components/detail-screen"
import { SearchScreen } from "@/components/search-screen"
import { FavoritesScreen } from "@/components/favorites-screen"
import { SettingsScreen } from "@/components/settings-screen"
import { BottomNavigation } from "@/components/bottom-navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { useLanguage } from "@/hooks/use-language"
import { getAllTips } from "@/data/health-data"
import {
  ACCESSIBILITY_EVENT,
  applySavedAccessibility,
  readVoiceEnabled,
} from "@/lib/accessibility"
import type { Screen, Category, Tip } from "@/types/health"

const FAVORITES_KEY = "health-app-favorites"
const KNOWN_TIP_IDS = new Set(getAllTips().map((tip) => tip.id))

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Keep only known tip ids, without duplicates (drops orphans from old data).
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && KNOWN_TIP_IDS.has(id)))]
  } catch {
    return []
  }
}

export default function HealthApp() {
  const { language } = useLanguage()
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null)
  // Where the detail screen was opened from, so "back" returns to the right place.
  const [detailOrigin, setDetailOrigin] = useState<Screen>("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [favorites, setFavorites] = useState<string[]>([])
  const [favoritesLoaded, setFavoritesLoaded] = useState(false)
  const [cameFromCategoriesList, setCameFromCategoriesList] = useState(false)
  const [settingsInitialView, setSettingsInitialView] = useState<"main" | "accessibility" | "emergency" | "about">(
    "main",
  )

  useEffect(() => {
    setFavorites(loadFavorites())
    setFavoritesLoaded(true)
  }, [])

  // Only persist after the initial load, otherwise the empty initial state
  // would overwrite the saved favorites on mount.
  useEffect(() => {
    if (!favoritesLoaded) return
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      // Storage unavailable (private mode/quota): favorites just won't persist.
    }
  }, [favorites, favoritesLoaded])

  // Saved font size/brightness must apply from app start, not only after
  // opening Settings; voice reading likewise works on every screen.
  useEffect(() => {
    applySavedAccessibility()
    let voiceEnabled = readVoiceEnabled()

    const onAccessibilityChange = () => {
      applySavedAccessibility()
      voiceEnabled = readVoiceEnabled()
      if (!voiceEnabled && "speechSynthesis" in window) speechSynthesis.cancel()
    }
    const onDoubleClick = (event: MouseEvent) => {
      if (!voiceEnabled || !("speechSynthesis" in window)) return
      const text = (event.target as HTMLElement).textContent?.trim()
      if (!text) return
      speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language === "es" ? "es-ES" : language === "en" ? "en-US" : "pt-BR"
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }

    window.addEventListener(ACCESSIBILITY_EVENT, onAccessibilityChange)
    document.addEventListener("dblclick", onDoubleClick)
    return () => {
      window.removeEventListener(ACCESSIBILITY_EVENT, onAccessibilityChange)
      document.removeEventListener("dblclick", onDoubleClick)
    }
  }, [language])

  // Each screen starts at the top instead of keeping the previous scroll.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentScreen, selectedCategory, selectedTip])

  const toggleFavorite = useCallback((tipId: string) => {
    setFavorites((prev) => (prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId]))
  }, [])

  const openTip = (tip: Tip, origin: Screen) => {
    setSelectedTip(tip)
    setDetailOrigin(origin)
    setCurrentScreen("detail")
  }

  const handleSearchNavigation = () => {
    setCurrentScreen("search")
  }

  const handleSettingsNavigation = () => {
    setSettingsInitialView("main")
    setCurrentScreen("settings")
  }

  const handleEmergencyNavigation = () => {
    setSettingsInitialView("emergency")
    setCurrentScreen("settings")
  }

  const handleScreenChange = (screen: Screen) => {
    setCurrentScreen(screen)

    // Reset states when changing screens
    if (screen !== "category") {
      setSelectedCategory(null)
      setCameFromCategoriesList(false)
    }
    if (screen !== "detail") {
      setSelectedTip(null)
    }
  }

  return (
    <ThemeProvider>
      <div className="max-w-md mx-auto bg-background min-h-screen relative">
        {currentScreen === "home" && (
          <HomeScreen
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCurrentScreen("category")
              setCameFromCategoriesList(false)
            }}
            onTipSelect={(tip) => openTip(tip, "home")}
            onSearchClick={handleSearchNavigation}
            onSettingsClick={handleSettingsNavigation}
            onEmergencyClick={handleEmergencyNavigation}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "categories-list" && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCurrentScreen("category")
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {currentScreen === "category" && !selectedCategory && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {currentScreen === "category" && selectedCategory && (
          <CategoryScreen
            category={selectedCategory}
            onBack={() => {
              if (cameFromCategoriesList) {
                setCurrentScreen("categories-list")
                setSelectedCategory(null)
                setCameFromCategoriesList(false)
              } else {
                setCurrentScreen("home")
              }
            }}
            onTipSelect={(tip) => openTip(tip, "category")}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "detail" && selectedTip && (
          <DetailScreen
            tip={selectedTip}
            onBack={() => setCurrentScreen(detailOrigin)}
            isFavorite={favorites.includes(selectedTip.id)}
            onToggleFavorite={() => toggleFavorite(selectedTip.id)}
          />
        )}

        {currentScreen === "search" && (
          <SearchScreen
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onTipSelect={(tip) => openTip(tip, "search")}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "favorites" && (
          <FavoritesScreen
            favorites={favorites}
            onTipSelect={(tip) => openTip(tip, "favorites")}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "settings" && (
          <SettingsScreen onBack={() => setCurrentScreen("home")} initialView={settingsInitialView} />
        )}

        <BottomNavigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
      </div>
    </ThemeProvider>
  )
}
