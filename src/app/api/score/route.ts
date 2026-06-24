import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { calculateScore } from '@/lib/engine/scoring'
import { MOCK_PROPERTIES } from '@/lib/mock-data'
import type { Property, SearchProfile } from '@/lib/types'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: Request) {
  const { property_id, search_profile_id } = await req.json()

  const supabase = createClient()

  // Try DB first, fallback to mock data
  let property: Property | undefined
  let profile: SearchProfile | undefined

  const { data: dbProperty } = await supabase
    .from('properties')
    .select('*')
    .eq('id', property_id)
    .single()

  property = dbProperty ?? MOCK_PROPERTIES.find(p => p.id === property_id)

  const { data: dbProfile } = await supabase
    .from('search_profiles')
    .select('*')
    .eq('id', search_profile_id)
    .single()

  profile = dbProfile

  if (!property || !profile) {
    return NextResponse.json({ error: 'Propiedad o perfil no encontrado' }, { status: 404 })
  }

  const breakdown = calculateScore(property, profile)

  // Claude qualitative adjustment (±15)
  let claude_adjustment = 0
  let claude_explanation = 'Sin ajuste cualitativo adicional.'

  try {
    const msg = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 256,
      messages: [{
        role: 'user',
        content: `Analizá esta propiedad en contexto del perfil del usuario.

PROPIEDAD:
- Ciudad: ${property.ciudad}, Zona: ${property.zona ?? 'sin zona'}
- Precio: USD ${property.precio}, Precio/m²: USD ${property.precio_m2}
- Superficie: ${property.superficie}m², Ambientes: ${property.ambientes}
- Cochera: ${property.cochera ? 'Sí' : 'No'}

PERFIL DEL USUARIO:
- Presupuesto: USD ${profile.presupuesto_min}–${profile.presupuesto_max}
- Zonas preferidas: ${profile.zonas_preferidas?.join(', ') ?? 'sin preferencia'}
- Restricciones: ${profile.restricciones ?? 'ninguna'}
- Preferencias: ${profile.preferencias ?? 'ninguna'}

Score base de la fórmula: ${breakdown.total}/100

Respondé SOLO con JSON: {"ajuste": <número entre -15 y 15>, "explicacion": "<1-2 oraciones concisas explicando el ajuste>"}`,
      }],
    })

    const text = msg.content[0].type === 'text' ? msg.content[0].text : ''
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      claude_adjustment = Math.max(-15, Math.min(15, parsed.ajuste ?? 0))
      claude_explanation = parsed.explicacion ?? claude_explanation
    }
  } catch {
    // Claude adjustment optional — continue with base score
  }

  const finalBreakdown = {
    ...breakdown,
    claude_adjustment,
    claude_explanation,
    total: Math.min(100, breakdown.total + claude_adjustment),
  }

  const explicacion = `Score ${finalBreakdown.total}/100. ${claude_explanation}`

  // Save to DB
  const { data: savedScore } = await supabase
    .from('opportunity_scores')
    .upsert({
      property_id: property.id,
      search_profile_id: profile.id,
      score: finalBreakdown.total,
      breakdown_json: finalBreakdown,
      explicacion,
    })
    .select()
    .single()

  return NextResponse.json({ score: savedScore ?? { score: finalBreakdown.total, breakdown_json: finalBreakdown, explicacion } })
}
