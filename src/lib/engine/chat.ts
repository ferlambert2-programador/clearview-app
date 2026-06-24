import type { Message, SearchProfile } from '@/lib/types'

export function extractSearchProfile(messages: Message[]): Partial<SearchProfile> | null {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i]
    if (msg.role !== 'assistant') continue
    const match = msg.content.match(/```json\s*([\s\S]*?)\s*```/)
    if (match) {
      try {
        const parsed = JSON.parse(match[1])
        if (parsed && typeof parsed === 'object') {
          return parsed as Partial<SearchProfile>
        }
      } catch {
        // not valid JSON, continue
      }
    }
  }
  return null
}
