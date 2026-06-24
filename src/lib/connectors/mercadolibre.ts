import type { PropertyConnector, NormalizedProperty } from './types'

export class MercadoLibreConnector implements PropertyConnector {
  private readonly baseUrl = 'https://inmuebles.mercadolibre.com.ar/venta/casas'

  async fetchListings(ciudad: string): Promise<NormalizedProperty[]> {
    const url = `${this.baseUrl}/${ciudad}/`
    console.warn(
      `[MercadoLibreConnector] Stub connector - skipping actual fetch for ${url}. ` +
      'MercadoLibre has anti-bot protection. Implement with a proper scraping service or official API.'
    )
    return []
  }
}

export const mercadoLibreConnector = new MercadoLibreConnector()
