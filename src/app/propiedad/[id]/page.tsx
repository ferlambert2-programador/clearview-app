'use client'

import { useParams, useRouter } from 'next/navigation'
import { MOCK_PROPERTIES } from '@/lib/mock-data'
import { calculateScore } from '@/lib/engine/scoring'
import { ScoreBreakdown } from '@/components/properties/ScoreBreakdown'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import type { SearchProfile } from '@/lib/types'

const MOCK_PROFILE: SearchProfile = {
  id: 'demo',
  user_id: 'demo',
  objetivo: 'compra',
  presupuesto_min: 40000,
  presupuesto_max: 120000,
  zonas_preferidas: ['Centro'],
  preferencias: 'cochera',
}

export default function PropiedadPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const property = MOCK_PROPERTIES.find(p => p.id === id)

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-text-secondary">Propiedad no encontrada.</p>
        <Button variant="ghost" onClick={() => router.push('/resultados')} className="mt-4">
          ← Volver
        </Button>
      </div>
    )
  }

  const breakdown = calculateScore(property, MOCK_PROFILE)

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => router.push('/resultados')}
          className="text-text-secondary hover:text-text-primary text-sm mb-8 flex items-center gap-1 transition-colors"
        >
          ← Volver a resultados
        </button>

        <div className="bg-surface border border-border rounded-2xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-text-muted text-sm uppercase tracking-widest text-xs mb-1">{property.fuente_origen}</p>
              <h1 className="text-2xl font-semibold text-text-primary">
                {property.ciudad}{property.zona ? `, ${property.zona}` : ''}
              </h1>
            </div>
            <div className="text-right">
              <div className={`text-5xl font-bold ${breakdown.total >= 70 ? 'text-success' : breakdown.total >= 50 ? 'text-warning' : 'text-text-secondary'}`}>
                {breakdown.total}
              </div>
              <p className="text-text-muted text-xs mt-1">Score</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-surface-elevated rounded-xl p-4">
              <p className="text-text-muted text-xs mb-1">Precio</p>
              <p className="text-text-primary font-semibold">
                USD {property.precio?.toLocaleString()}
              </p>
            </div>
            <div className="bg-surface-elevated rounded-xl p-4">
              <p className="text-text-muted text-xs mb-1">USD/m²</p>
              <p className="text-text-primary font-semibold">{property.precio_m2?.toLocaleString()}</p>
            </div>
            <div className="bg-surface-elevated rounded-xl p-4">
              <p className="text-text-muted text-xs mb-1">Superficie</p>
              <p className="text-text-primary font-semibold">{property.superficie} m²</p>
            </div>
            <div className="bg-surface-elevated rounded-xl p-4">
              <p className="text-text-muted text-xs mb-1">Ambientes</p>
              <p className="text-text-primary font-semibold">{property.ambientes}</p>
            </div>
          </div>

          {property.cochera && (
            <div className="flex items-center gap-2 text-success text-sm mb-6">
              <span>✓</span>
              <span>Incluye cochera</span>
            </div>
          )}

          <ScoreBreakdown breakdown={breakdown} />

          {property.fuente_url && (
            <div className="mt-8 pt-6 border-t border-border">
              <a
                href={property.fuente_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors text-sm"
              >
                Ver publicación original →
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
