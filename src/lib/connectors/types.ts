export interface PropertyConnector {
  fetchListings(ciudad: string): Promise<NormalizedProperty[]>
}

export interface NormalizedProperty {
  ciudad: string
  zona?: string
  precio?: number
  precio_m2?: number
  superficie?: number
  ambientes?: number
  cochera?: boolean
  fuente_url?: string
  fuente_origen: string
  fecha_publicacion?: Date
}
