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
import { ProfileScreen } from "@/components/profile-screen"
import { ThemeProvider } from "@/components/theme-provider"
import { useLanguage } from "@/hooks/use-language"
import { getAllTips } from "@/data/health-data"
import {
  ACCESSIBILITY_EVENT,
  applySavedAccessibility,
  readVoiceEnabled,
} from "@/lib/accessibility"
import type { Screen, Category, Tip } from "@/types/health"

import {
  GUEST_ID,
  clearLegacyFavorites,
  createProfile,
  loadFavoritesByProfile,
  loadLegacyFavorites,
  loadProfiles,
  saveFavoritesByProfile,
  saveProfiles,
  type AvatarColor,
  type AvatarIcon,
  type FavoritesByProfile,
  type Profile,
} from "@/lib/profiles"

const KNOWN_TIP_IDS = new Set(getAllTips().map((tip) => tip.id))

export default function HealthApp() {
  const { language } = useLanguage()
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null)
  // Where the detail screen was opened from, so "back" returns to the right place.
  const [detailOrigin, setDetailOrigin] = useState<Screen>("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [profiles, setProfiles] = useState<Profile[]>([])
  // null = entry screen; GUEST_ID = visitor; otherwise a profile id.
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null)
  const [favoritesByProfile, setFavoritesByProfile] = useState<FavoritesByProfile>({})
  const [profilesLoaded, setProfilesLoaded] = useState(false)
  const favorites = activeProfileId ? (favoritesByProfile[activeProfileId] ?? []) : []
  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? null
  const [cameFromCategoriesList, setCameFromCategoriesList] = useState(false)
  const [settingsInitialView, setSettingsInitialView] = useState<"main" | "accessibility" | "emergency" | "about">(
    "main",
  )

  useEffect(() => {
    setProfiles(loadProfiles())
    setFavoritesByProfile(loadFavoritesByProfile(KNOWN_TIP_IDS))
    setProfilesLoaded(true)
  }, [])

  // Only persist after the initial load, otherwise the empty initial state
  // would overwrite saved data on mount.
  useEffect(() => {
    if (!profilesLoaded) return
    saveProfiles(profiles)
  }, [profiles, profilesLoaded])

  useEffect(() => {
    if (!profilesLoaded) return
    saveFavoritesByProfile(favoritesByProfile)
  }, [favoritesByProfile, profilesLoaded])

  const handleCreateProfile = (name: string, color: AvatarColor, icon: AvatarIcon) => {
    const profile = createProfile(name, color, icon)
    if (!profile) return
    const isFirstProfile = profiles.length === 0
    setProfiles((prev) => [...prev, profile])
    if (isFirstProfile) {
      // Favorites saved before profiles existed migrate to the first profile.
      const legacy = loadLegacyFavorites(KNOWN_TIP_IDS)
      if (legacy.length > 0) {
        setFavoritesByProfile((prev) => ({
          ...prev,
          [profile.id]: [...new Set([...(prev[profile.id] ?? []), ...legacy])],
        }))
      }
      clearLegacyFavorites()
    }
    setActiveProfileId(profile.id)
    setCurrentScreen("home")
  }

  const handleSignOut = () => {
    setActiveProfileId(null)
    setCurrentScreen("home")
    setSelectedCategory(null)
    setSelectedTip(null)
  }

  const handleDeleteProfile = (profileId: string) => {
    setProfiles((prev) => prev.filter((profile) => profile.id !== profileId))
    setFavoritesByProfile((prev) => {
      const next = { ...prev }
      delete next[profileId]
      return next
    })
    if (activeProfileId === profileId) handleSignOut()
  }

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

  const toggleFavorite = useCallback(
    (tipId: string) => {
      if (!activeProfileId) return
      setFavoritesByProfile((prev) => {
        const current = prev[activeProfileId] ?? []
        const next = current.includes(tipId) ? current.filter((id) => id !== tipId) : [...current, tipId]
        return { ...prev, [activeProfileId]: next }
      })
    },
    [activeProfileId],
  )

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
        {profilesLoaded && activeProfileId === null && (
          <ProfileScreen
            profiles={profiles}
            onSelect={(profile) => {
              setActiveProfileId(profile.id)
              setCurrentScreen("home")
            }}
            onCreate={handleCreateProfile}
            onGuest={() => {
              setActiveProfileId(GUEST_ID)
              setCurrentScreen("home")
            }}
          />
        )}

        {activeProfileId !== null && currentScreen === "home" && (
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
            activeProfile={activeProfile}
            isGuest={activeProfileId === GUEST_ID}
          />
        )}

        {activeProfileId !== null && currentScreen === "categories-list" && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCurrentScreen("category")
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {activeProfileId !== null && currentScreen === "category" && !selectedCategory && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {activeProfileId !== null && currentScreen === "category" && selectedCategory && (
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

        {activeProfileId !== null && currentScreen === "detail" && selectedTip && (
          <DetailScreen
            tip={selectedTip}
            onBack={() => setCurrentScreen(detailOrigin)}
            isFavorite={favorites.includes(selectedTip.id)}
            onToggleFavorite={() => toggleFavorite(selectedTip.id)}
          />
        )}

        {activeProfileId !== null && currentScreen === "search" && (
          <SearchScreen
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onTipSelect={(tip) => openTip(tip, "search")}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {activeProfileId !== null && currentScreen === "favorites" && (
          <FavoritesScreen
            favorites={favorites}
            onTipSelect={(tip) => openTip(tip, "favorites")}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {activeProfileId !== null && currentScreen === "settings" && (
          <SettingsScreen onBack={() => setCurrentScreen("home")} initialView={settingsInitialView} activeProfile={activeProfile} isGuest={activeProfileId === GUEST_ID} onSignOut={handleSignOut} profiles={profiles} onDeleteProfile={handleDeleteProfile} />
        )}

        {activeProfileId !== null && <BottomNavigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />}
      </div>
    </ThemeProvider>
  )
}
