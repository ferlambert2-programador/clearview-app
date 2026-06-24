'use client'

import { motion } from 'framer-motion'
import type { ScoreBreakdown as ScoreBreakdownType } from '@/lib/types'

interface ScoreBreakdownProps {
  breakdown: ScoreBreakdownType
}

const BREAKDOWN_ITEMS = [
  { key: 'precio_m2_score', label: 'Precio por m²', max: 30 },
  { key: 'tiempo_mercado_score', label: 'Tiempo en mercado', max: 20 },
  { key: 'superficie_score', label: 'Relación superficie/presupuesto', max: 20 },
  { key: 'rebaja_score', label: 'Rebaja detectada', max: 20 },
  { key: 'cochera_score', label: 'Cochera', max: 10 },
] as const

export function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  return (
    <div className="space-y-4">
      {BREAKDOWN_ITEMS.map(({ key, label, max }) => {
        const value = breakdown[key]
        const pct = (value / max) * 100
        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-text-secondary">{label}</span>
              <span className="text-sm font-medium text-text-primary">
                {value}<span className="text-text-muted">/{max}</span>
              </span>
            </div>
            <div className="h-1.5 bg-surface-elevated rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="h-full bg-accent rounded-full"
              />
            </div>
          </div>
        )
      })}

      <div className="pt-3 mt-3 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">Ajuste IA</span>
          <span className={`text-sm font-medium ${breakdown.claude_adjustment >= 0 ? 'text-success' : 'text-red-400'}`}>
            {breakdown.claude_adjustment >= 0 ? '+' : ''}{breakdown.claude_adjustment}
          </span>
        </div>
        <p className="text-xs text-text-muted bg-surface-elevated rounded-xl px-4 py-3 leading-relaxed">
          {breakdown.claude_explanation}
        </p>
      </div>
    </div>
  )
}
