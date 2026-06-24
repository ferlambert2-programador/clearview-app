'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { Property, OpportunityScore } from '@/lib/types'
import { formatPrice, formatM2, timeAgo } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface PropertyCardProps {
  property: Property
  score?: OpportunityScore
  index?: number
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 75 ? 'text-success border-success/30 bg-success/10' :
    score >= 50 ? 'text-warning border-warning/30 bg-warning/10' :
    'text-text-secondary border-border bg-surface-elevated'

  return (
    <div className={cn('flex flex-col items-center justify-center w-16 h-16 rounded-2xl border', color)}>
      <span className="text-2xl font-bold leading-none">{Math.round(score)}</span>
      <span className="text-[10px] uppercase tracking-wider opacity-70 mt-0.5">score</span>
    </div>
  )
}

export function PropertyCard({ property, score, index = 0 }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link href={`/propiedad/${property.id}`}>
        <div className="group bg-surface border border-border rounded-2xl p-6 hover:border-accent/40 hover:bg-surface-elevated transition-all duration-200 cursor-pointer">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-text-muted uppercase tracking-wider">
                  {property.ciudad}
                </span>
                {property.zona && (
                  <>
                    <span className="text-text-muted">·</span>
                    <span className="text-xs text-text-muted">{property.zona}</span>
                  </>
                )}
              </div>

              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {property.ambientes ? `${property.ambientes} amb.` : 'Propiedad'}{' '}
                {formatM2(property.superficie)}
                {property.cochera ? ' · Cochera' : ''}
              </h3>

              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-2xl font-semibold text-text-primary">
                  {formatPrice(property.precio)}
                </span>
                {property.precio_m2 && (
                  <span className="text-sm text-text-muted ml-2">
                    {formatPrice(property.precio_m2)}/m²
                  </span>
                )}
              </div>

              {score && (
                <p className="text-sm text-text-secondary line-clamp-2">
                  {score.explicacion}
                </p>
              )}
            </div>

            {score && <ScoreBadge score={score.score} />}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
            <span className="text-xs text-text-muted">{timeAgo(property.fecha_publicacion)}</span>
            <span className="text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">
              Ver detalle →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
