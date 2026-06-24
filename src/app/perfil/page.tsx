'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import type { User } from '@supabase/supabase-js'

export default function PerfilPage() {
  const [user, setUser] = useState<User | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [supabase.auth])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold text-text-primary mb-2">Mi perfil</h1>
        <p className="text-text-secondary mb-10">Tu cuenta de Clearview</p>

        <div className="bg-surface border border-border rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white font-semibold text-xl">
              {user?.email?.[0].toUpperCase() ?? '?'}
            </div>
            <div>
              <p className="text-text-primary font-medium">{user?.email}</p>
              <p className="text-text-muted text-sm">Usuario de Clearview</p>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col gap-3">
            <Link href="/chat">
              <Button variant="secondary" className="w-full justify-center">
                Nuevo perfil de búsqueda
              </Button>
            </Link>
            <Button variant="ghost" onClick={handleLogout} className="w-full justify-center text-text-muted hover:text-text-primary">
              Cerrar sesión
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
