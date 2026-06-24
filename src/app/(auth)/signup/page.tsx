import { AuthForm } from '@/components/auth/AuthForm'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Crear cuenta — Clearview' }

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-140px)] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-text-primary mb-2">Empezá gratis</h1>
          <p className="text-text-secondary text-sm">Creá tu cuenta y encontrá tu próxima oportunidad</p>
        </div>
        <AuthForm mode="signup" />
      </div>
    </div>
  )
}
