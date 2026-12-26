import type { Language } from "@/lib/translations"

export interface TipVideo {
  videoId: string
  title: string
  channel: string
  label?: Record<Language, string>
}

// Curated 2026-12-26: only official/trusted channels, each ID verified via
// YouTube oEmbed (title + channel). Tips without a reliable official short
// video intentionally have no entry.
export const tipVideos: Record<string, TipVideo[]> = {
  // Cortes e Arranhões — Einstein Hospital Israelita
  "1": [
    {
      videoId: "9VRcB00d99U",
      title: "Sangramento: como estancar em emergências | Primeiros Socorros",
      channel: "Einstein Hospital Israelita",
    },
  ],
  // Engasgo — Ministério da Saúde (SAMU 192)
  "3": [
    {
      videoId: "PyMq2iDMEkI",
      title: "SAMU 192: Adulto engasgado? Veja como realizar a manobra de Heimlich",
      channel: "Ministério da Saúde",
      label: { pt: "Adulto", es: "Adulto", en: "Adult" },
    },
    {
      videoId: "gwAgRYYw1n8",
      title: "SAMU 192: O que fazer em caso de engasgo em crianças",
      channel: "Ministério da Saúde",
      label: { pt: "Criança", es: "Niño", en: "Child" },
    },
    {
      videoId: "NRBK74-P6JU",
      title: "SAMU 192: O que fazer em caso de engasgo em bebê?",
      channel: "Ministério da Saúde",
      label: { pt: "Bebê", es: "Bebé", en: "Baby" },
    },
  ],
  // Higiene das Mãos — CISSUL/SAMU 192
  "11": [
    {
      videoId: "N_aKsZCZ3mU",
      title: "HIGIENIZAÇÃO CORRETA DAS MÃOS - CISSUL/SAMU 192",
      channel: "CISSUL SAMU",
    },
  ],
}
