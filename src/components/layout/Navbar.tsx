'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'

const NAV_LINKS = [
  { href: '/chat', label: 'Chat IA' },
  { href: '/resultados', label: 'Oportunidades' },
  { href: '/favoritos', label: 'Favoritos' },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-text-primary tracking-tight">
          Clearview
          <span className="text-accent">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm transition-colors duration-200',
                pathname === link.href
                  ? 'text-text-primary bg-surface-elevated'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                href="/perfil"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                Perfil
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-text-muted hover:text-text-secondary transition-colors"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors px-3 py-1.5"
              >
                Entrar
              </Link>
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  href="/signup"
                  className="text-sm bg-accent text-white px-3 py-1.5 rounded-lg hover:bg-accent-hover transition-colors"
                >
                  Registrarse
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
