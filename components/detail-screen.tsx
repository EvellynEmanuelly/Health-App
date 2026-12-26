"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Info, Play, Star, Volume2, VolumeX } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory, getTranslatedTips } from "@/lib/translated-health-data"
import type { Tip } from "@/types/health"
import { tipVideos, type TipVideo } from "@/lib/tip-videos"
import { tipSources } from "@/lib/tip-sources"

interface DetailScreenProps {
  tip: Tip
  onBack: () => void
  isFavorite: boolean
  onToggleFavorite: () => void
}

export function DetailScreen({ tip, onBack, isFavorite, onToggleFavorite }: DetailScreenProps) {
  const { language, t } = useLanguage()
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)
  const videos = tipVideos[tip.id] ?? []
  const source = tipSources[tip.id]
  const categoryData = getTranslatedCategory(tip.category, language)
  // Re-derive in the current language: the stored tip may be in the old one.
  const currentTip = getTranslatedTips(language).find((item) => item.id === tip.id) ?? tip

  useEffect(
    () => () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel()
    },
    [],
  )

  const toggleSpeech = () => {
    if (!("speechSynthesis" in window)) return
    if (isSpeaking) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }
    speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(
      `${currentTip.title}. ${currentTip.description}. ${currentTip.content}`,
    )
    utterance.lang = language === "pt" ? "pt-BR" : language === "es" ? "es" : "en"
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    speechSynthesis.speak(utterance)
  }

  const lines = currentTip.content.split("\n")
  const favoriteClass = isFavorite
    ? "bg-amber-400 text-amber-950 shadow-amber-400/30 hover:bg-amber-300"
    : "bg-white text-slate-700 shadow-sky-900/5 ring-1 ring-slate-200 hover:bg-amber-50 hover:text-amber-600 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-amber-500/10"
  const speechClass = isSpeaking
    ? "bg-sky-600 text-white shadow-sky-600/30 hover:bg-sky-500"
    : "bg-white text-sky-700 shadow-sky-900/5 ring-1 ring-sky-100 hover:bg-sky-50 dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-800 dark:hover:bg-sky-500/10"

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <header className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 px-6 pb-8 pt-8 text-white shadow-lg shadow-sky-600/20 dark:from-sky-800 dark:via-blue-900 dark:to-cyan-800">
        <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-200/20" />
        <div className="relative flex items-start justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 shrink-0 rounded-full bg-white/15 p-0 text-white ring-1 ring-white/25 hover:bg-white/25 hover:text-white" aria-label={t.back}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/30 backdrop-blur ${categoryData?.color ?? "bg-white/20 text-white"}`}>
            {currentTip.icon}
          </div>
        </div>
        <div className="relative mt-5">
          {categoryData && (
            <Badge className="rounded-full border-0 bg-white/20 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20">
              {categoryData.title}
            </Badge>
          )}
          <h1 className="mt-3 text-balance text-2xl font-bold leading-tight tracking-tight">{currentTip.title}</h1>
          <p className="mt-1.5 text-sm leading-snug text-sky-50/90">{currentTip.description}</p>
        </div>
      </header>

      <main className="px-5 pb-28 pt-6">
        <div className="mb-4 flex gap-3">
          <Button
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            className={`h-12 flex-1 rounded-full text-[15px] font-semibold shadow-sm transition focus-visible:ring-sky-500 ${favoriteClass}`}
          >
            <Star className={`mr-2 h-5 w-5 ${isFavorite ? "fill-amber-950" : ""}`} />
            {t.favorites}
          </Button>
          <Button
            type="button"
            onClick={toggleSpeech}
            aria-pressed={isSpeaking}
            className={`h-12 flex-1 rounded-full text-[15px] font-semibold shadow-sm transition focus-visible:ring-sky-500 ${speechClass}`}
          >
            {isSpeaking ? <VolumeX className="mr-2 h-5 w-5" /> : <Volume2 className="mr-2 h-5 w-5" />}
            {t.voiceReading}
          </Button>
        </div>


        {videos.length > 0 && (
          <Card className="mb-4 rounded-3xl border-sky-100 bg-white py-0 shadow-sm shadow-sky-900/5 dark:border-slate-800 dark:bg-slate-900">
            <CardContent className="p-5">
              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{t.watchHow}</h2>
              <div className="mt-4 space-y-4">
                {videos.map((video: TipVideo) => (
                  <div key={video.videoId}>
                    {video.label && (
                      <Badge className="mb-2 rounded-full border-0 bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:bg-sky-500/15 dark:text-sky-300">
                        {video.label[language]}
                      </Badge>
                    )}
                    <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">
                      {playingVideo === video.videoId ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
                          title={video.title}
                          className="absolute inset-0 h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingVideo(video.videoId)}
                          aria-label={`${t.watchVideo}: ${video.title}`}
                          className="group absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-slate-950/25 transition group-hover:bg-slate-950/35">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-black/30 transition group-hover:scale-105">
                              <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-white" />
                            </span>
                          </span>
                        </button>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100">{video.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{video.channel} · YouTube</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 rounded-2xl bg-red-50 p-3 text-[13px] font-medium leading-relaxed text-red-800 ring-1 ring-red-100 dark:bg-red-500/10 dark:text-red-200 dark:ring-red-500/20">
                <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                {t.videoEmergencyWarning}
              </p>
            </CardContent>
          </Card>
        )}

        <Card className="rounded-3xl border-slate-100 bg-white py-0 shadow-sm shadow-sky-900/5 dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="p-5">
            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{t.instructions}</h2>
            <div className="mt-4 space-y-2.5">
              {lines.map((line, index) => {
                const trimmed = line.trim()
                if (!trimmed) return <div key={index} aria-hidden="true" className="h-2" />
                const step = trimmed.match(/^(\d+)\.\s+(.*)$/)
                if (step) {
                  return (
                    <div key={index} className="flex items-start gap-3 rounded-2xl bg-sky-50/80 p-3.5 dark:bg-sky-500/10">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 text-[13px] font-bold text-white shadow-sm shadow-sky-500/30">
                        {step[1]}
                      </span>
                      <p className="min-w-0 flex-1 break-words pt-0.5 text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
                        {step[2]}
                      </p>
                    </div>
                  )
                }
                if (trimmed.startsWith("•")) {
                  return (
                    <div key={index} className="flex items-start gap-3 px-3.5 py-1">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <p className="min-w-0 flex-1 break-words text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                        {trimmed.replace(/^•\s*/, "")}
                      </p>
                    </div>
                  )
                }
                return (
                  <p
                    key={index}
                    className="break-words px-1 pt-2 text-[15px] font-bold leading-relaxed text-slate-900 first:pt-0 dark:text-white"
                  >
                    {trimmed}
                  </p>
                )
              })}
            </div>

            {source && (
              <p className="mt-5 px-1 text-[13px] text-slate-500 dark:text-slate-400">
                {t.sourceLabel}:{" "}
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-600 dark:text-sky-300">
                  {source.name}
                </a>
              </p>
            )}
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100 dark:bg-amber-500/10 dark:ring-amber-500/20">
              <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <p className="min-w-0 text-sm leading-relaxed text-amber-900 dark:text-amber-100">
                <strong>{t.importantNote}:</strong> {t.importantNoteText}
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
