import db from '@/lib/db'

async function generateWithReplicate(cityName: string): Promise<string | null> {
  const token = process.env['REPLICATE_API_TOKEN']
  if (!token) return null

  const prompt = `Cinematic aerial drone photograph of ${cityName}, France, golden hour sunset, beautiful French architecture, city skyline, warm golden light, photorealistic, 8K ultra detailed, stunning landscape`

  try {
    // Créer la prédiction
    const createRes = await fetch('https://api.replicate.com/v1/models/black-forest-labs/flux-schnell/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        input: {
          prompt,
          width: 1280,
          height: 720,
          num_outputs: 1,
          num_inference_steps: 4,
        }
      }),
    })

    if (!createRes.ok) return null
    const prediction = await createRes.json()
    const predictionId = prediction.id
    if (!predictionId) return null

    // Attendre le résultat (max 60 secondes)
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 2000))
      const pollRes = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      })
      if (!pollRes.ok) continue
      const result = await pollRes.json()
      if (result.status === 'succeeded' && result.output?.[0]) {
        return result.output[0]
      }
      if (result.status === 'failed') return null
    }
    return null
  } catch {
    return null
  }
}

export async function getCityAIPhoto(cityName: string, slug: string): Promise<string | null> {
  // Vérifier le cache SQLite
  const cached = db.prepare('SELECT url FROM city_photos WHERE slug = ?').get(slug) as { url: string } | undefined
  if (cached) return cached.url

  // Générer avec Replicate
  const url = await generateWithReplicate(cityName)
  if (!url) return null

  // Stocker en cache
  db.prepare('INSERT OR REPLACE INTO city_photos (slug, url) VALUES (?, ?)').run(slug, url)
  return url
}
