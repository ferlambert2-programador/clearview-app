import type { Property, SearchProfile, ScoreBreakdown } from '@/lib/types'

export const CITY_MEDIANS: Record<string, number> = {
  'trenque-lauquen': 800,
  'trenque lauquen': 800,
  junin: 1200,
  junín: 1200,
  'la-plata': 2000,
  'la plata': 2000,
}

function getCityMedian(ciudad: string): number {
  const key = ciudad.toLowerCase()
  return CITY_MEDIANS[key] ?? 1200
}

export function calculateScore(
  property: Property,
  profile: SearchProfile,
  previousPrice?: number
): ScoreBreakdown {
  let precio_m2_score = 0
  if (property.precio_m2) {
    const median = getCityMedian(property.ciudad)
    const diff = (median - property.precio_m2) / median
    if (diff >= 0.2) precio_m2_score = 30
    else if (diff >= 0.1) precio_m2_score = 20
    else if (diff >= 0) precio_m2_score = 10
    else precio_m2_score = 0
  }

  let tiempo_mercado_score = 0
  if (property.fecha_publicacion) {
    const days = Math.floor(
      (Date.now() - new Date(property.fecha_publicacion).getTime()) / (1000 * 60 * 60 * 24)
    )
    if (days < 7) tiempo_mercado_score = 5
    else if (days < 30) tiempo_mercado_score = 15
    else if (days < 60) tiempo_mercado_score = 20
    else tiempo_mercado_score = 10
  }

  const wantsCochera = profile.preferencias?.toLowerCase().includes('cochera') ?? false
  const cochera_score = property.cochera && wantsCochera ? 10 : 0

  let superficie_score = 0
  if (property.precio && property.superficie) {
    const budgetMax = profile.presupuesto_max ?? 100000
    const referenceM2 = budgetMax > 80000 ? 80 : budgetMax > 50000 ? 60 : 45
    const ratio = (property.superficie / referenceM2) * 20
    superficie_score = Math.min(20, Math.round(ratio))
  }

  const rebaja_score =
    previousPrice && property.precio && property.precio < previousPrice ? 20 : 0

  const subtotal = precio_m2_score + tiempo_mercado_score + cochera_score + superficie_score + rebaja_score
  const claude_adjustment = 0
  const claude_explanation = 'Pendiente análisis cualitativo de IA.'
  const total = Math.min(100, subtotal + claude_adjustment)

  return {
    precio_m2_score,
    tiempo_mercado_score,
    cochera_score,
    superficie_score,
    rebaja_score,
    claude_adjustment,
    claude_explanation,
    total,
  }
}
