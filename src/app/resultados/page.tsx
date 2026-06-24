'use client'

import { motion } from 'framer-motion'
import { MOCK_PROPERTIES } from '@/lib/mock-data'
import { calculateScore } from '@/lib/engine/scoring'
import { PropertyCard } from '@/components/properties/PropertyCard'
import type { SearchProfile } from '@/lib/types'

const MOCK_PROFILE: SearchProfile = {
  id: 'demo',
  user_id: 'demo',
  objetivo: 'compra',
  presupuesto_min: 40000,
  presupuesto_max: 120000,
  zonas_preferidas: ['Centro'],
  preferencias: 'cochera, luminoso',
}

export default function ResultadosPage() {
  const scored = MOCK_PROPERTIES.map(p => ({
    property: p,
    breakdown: calculateScore(p, MOCK_PROFILE),
  })).sort((a, b) => b.breakdown.total - a.breakdown.total).slice(0, 5)

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-text-secondary text-sm mb-2 uppercase tracking-widest text-xs">Oportunidades detectadas</p>
        <h1 className="text-3xl font-semibold text-text-primary">Tus mejores opciones</h1>
        <p className="text-text-secondary mt-2">Curadas por IA según tu perfil de búsqueda</p>
      </motion.div>

      <div className="flex flex-col gap-4">
        {scored.map(({ property, breakdown }, i) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <PropertyCard
                property={property}
                score={{
                  id: `score-${property.id}`,
                  property_id: property.id,
                  search_profile_id: MOCK_PROFILE.id,
                  score: breakdown.total,
                  breakdown_json: breakdown,
                  explicacion: `Score ${breakdown.total}/100. Precio/m² ${breakdown.precio_m2_score >= 20 ? 'muy competitivo' : breakdown.precio_m2_score >= 10 ? 'en línea con el mercado' : 'por encima del mercado'}.`,
                }}
              />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
