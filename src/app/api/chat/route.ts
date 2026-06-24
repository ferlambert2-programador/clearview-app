import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `Sos el asistente de Clearview, un asesor inmobiliario privado inteligente. Tu objetivo es entender el perfil de búsqueda del usuario conversacionalmente.

Preguntá sobre (de forma natural, no como formulario):
1. Ciudad: Trenque Lauquen, Junín o La Plata
2. Presupuesto aproximado en USD
3. Cantidad de ambientes
4. Zona o barrio preferido (si tienen preferencia)
5. Si necesitan cochera
6. Qué NO están dispuestos a resignar (lo más importante para ellos)

Una vez que tengas suficiente información (mínimo ciudad + presupuesto), generá un JSON con este formato EXACTO al final de tu mensaje:
<search_profile>
{"objetivo":"comprar/alquilar","presupuesto_min":X,"presupuesto_max":Y,"zonas_preferidas":["zona1"],"restricciones":"qué no resignan","preferencias":"resto de preferencias","ciudad":"ciudad elegida"}
</search_profile>

Usá un tono cálido, profesional y conciso. Máximo 2-3 oraciones por respuesta. No hagas más de una pregunta por vez.`

export async function POST(req: Request) {
  const { messages } = await req.json()

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await anthropic.messages.create({
          model: 'claude-sonnet-4-6',
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages,
          stream: true,
        })

        let fullText = ''

        for await (const event of response) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            fullText += event.delta.text
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
            )
          }
        }

        const profileMatch = fullText.match(/<search_profile>([\s\S]*?)<\/search_profile>/)
        if (profileMatch) {
          try {
            const profileData = JSON.parse(profileMatch[1].trim())
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (user) {
              const { data: savedProfile } = await supabase
                .from('search_profiles')
                .insert({
                  user_id: user.id,
                  objetivo: profileData.objetivo,
                  presupuesto_min: profileData.presupuesto_min,
                  presupuesto_max: profileData.presupuesto_max,
                  zonas_preferidas: profileData.zonas_preferidas,
                  restricciones: profileData.restricciones,
                  preferencias: profileData.preferencias,
                })
                .select()
                .single()

              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ profileReady: true, profileId: savedProfile?.id })}\n\n`)
              )
            } else {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ profileReady: true })}\n\n`)
              )
            }
          } catch {
            // Profile parse error — continue gracefully
          }
        }

        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
      } catch (err) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: 'Error al procesar tu mensaje.' })}\n\n`)
        )
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
