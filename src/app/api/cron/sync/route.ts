import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MercadoLibreConnector } from '@/lib/connectors/mercadolibre'

const CITIES = ['trenque lauquen', 'junin', 'la plata']

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  const expected = `Bearer ${process.env.CRON_SECRET}`

  if (authHeader !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()
  const connector = new MercadoLibreConnector()
  const results = { cities: 0, upserted: 0, errors: [] as string[] }

  for (const city of CITIES) {
    try {
      const listings = await connector.fetchListings(city)
      results.cities++

      for (const listing of listings) {
        const { error } = await supabase.from('properties').upsert(
          {
            ...listing,
            fecha_publicacion: listing.fecha_publicacion?.toISOString(),
            last_seen: new Date().toISOString(),
          },
          { onConflict: 'fuente_url' }
        )
        if (!error) results.upserted++
      }
    } catch (err) {
      results.errors.push(`${city}: ${err instanceof Error ? err.message : 'unknown'}`)
    }
  }

  return NextResponse.json({ ok: true, ...results })
}
