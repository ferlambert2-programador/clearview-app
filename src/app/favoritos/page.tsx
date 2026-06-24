'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function FavoritosPage() {
  // In a real implementation, this would fetch from Supabase
  const favorites: never[] = []

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold text-text-primary mb-2">Favoritos</h1>
        <p className="text-text-secondary mb-10">Propiedades que guardaste</p>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-elevated flex items-center justify-center mb-6 text-3xl">
              ♡
            </div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">Todavía no guardaste nada</h2>
            <p className="text-text-secondary mb-8 max-w-sm">
              Guardá propiedades desde los resultados para volver a verlas acá.
            </p>
            <Link href="/resultados">
              <Button variant="primary">Ver oportunidades</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Favorite cards would render here */}
          </div>
        )}
      </motion.div>
    </div>
  )
}
