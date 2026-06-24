import { Metadata } from 'next'
import { ChatInterface } from '@/components/chat/ChatInterface'

export const metadata: Metadata = { title: 'Chat IA — Clearview' }

export default function ChatPage() {
  return (
    <div className="max-w-2xl mx-auto pt-8 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-text-primary">Tu asesor privado</h1>
        <p className="text-text-secondary text-sm mt-1">
          Contame qué buscás y encuentro las mejores oportunidades para vos
        </p>
      </div>
      <ChatInterface />
    </div>
  )
}
