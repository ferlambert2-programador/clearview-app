'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import type { HTMLAttributes } from 'react'

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd'> {
  hover?: boolean
}

export function Card({ hover = false, className, children, ...props }: CardProps) {
  const base = cn(
    'bg-surface border border-border rounded-2xl',
    hover && 'cursor-pointer transition-all duration-200 hover:border-accent/40 hover:bg-surface-elevated',
    className
  )

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className={base}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={base} {...props}>
      {children}
    </div>
  )
}
