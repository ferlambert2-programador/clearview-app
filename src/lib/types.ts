export interface Property {
  id: string
  ciudad: string
  zona?: string
  precio?: number
  precio_m2?: number
  superficie?: number
  ambientes?: number
  cochera?: boolean
  estado?: string
  fuente_url?: string
  fuente_origen?: string
  fecha_publicacion?: string
  last_seen?: string
  created_at?: string
}

export interface SearchProfile {
  id: string
  user_id: string
  objetivo?: string
  presupuesto_min?: number
  presupuesto_max?: number
  zonas_preferidas?: string[]
  restricciones?: string
  preferencias?: string
  created_at?: string
}

export interface ScoreBreakdown {
  precio_m2_score: number
  tiempo_mercado_score: number
  cochera_score: number
  superficie_score: number
  rebaja_score: number
  claude_adjustment: number
  claude_explanation: string
  total: number
}

export interface OpportunityScore {
  id: string
  property_id: string
  search_profile_id: string
  score: number
  breakdown_json: ScoreBreakdown
  explicacion: string
  created_at?: string
}

export interface Favorite {
  id: string
  user_id: string
  property_id: string
  created_at?: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}
