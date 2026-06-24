'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center max-w-3xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface-elevated text-text-secondary text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          Actualizado 2× al día
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-semibold tracking-tight text-text-primary mb-6 leading-[1.1]"
        >
          Tu asesor
          <br />
          <span className="text-accent">inmobiliario</span>
          <br />
          privado
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-xl text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Encontramos las oportunidades que el mercado esconde.
          IA que entiende lo que buscás y filtra el ruido.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link href="/chat">
            <Button size="lg" variant="primary">
              Empezar ahora
            </Button>
          </Link>
          <Link href="/resultados">
            <Button size="lg" variant="secondary">
              Ver oportunidades
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-8 text-text-muted text-sm"
        >
          <span>3 ciudades analizadas</span>
          <span className="w-px h-4 bg-border" />
          <span>Actualizado 2× al día</span>
          <span className="w-px h-4 bg-border" />
          <span>IA integrada</span>
        </motion.div>
      </motion.div>
    </div>
  )
}
