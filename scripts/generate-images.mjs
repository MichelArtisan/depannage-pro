/**
 * Génération automatique des 36 photos héro — villes du 92
 * Utilise Replicate API (Flux Schnell — ~0,003€/image)
 *
 * Usage :
 *   REPLICATE_API_TOKEN=votre_token node scripts/generate-images.mjs
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'camion')

const API_TOKEN = process.env.REPLICATE_API_TOKEN
if (!API_TOKEN) {
  console.error('❌ Manque : REPLICATE_API_TOKEN=xxx node scripts/generate-images.mjs')
  process.exit(1)
}

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true })

const CITIES = [
  { slug: 'antony',                service: 'Serrurier',    name: 'Antony',                 landmark: 'southern Paris suburbs' },
  { slug: 'asnieres-sur-seine',    service: 'Plombier',     name: 'Asnières-sur-Seine',     landmark: 'the Seine river' },
  { slug: 'bagneux',               service: 'Électricien',  name: 'Bagneux',                landmark: 'southern Paris' },
  { slug: 'bois-colombes',         service: 'Serrurier',    name: 'Bois-Colombes',          landmark: 'northwestern Paris suburbs' },
  { slug: 'boulogne-billancourt',  service: 'Plombier',     name: 'Boulogne-Billancourt',   landmark: 'the Seine river bend' },
  { slug: 'bourg-la-reine',        service: 'Électricien',  name: 'Bourg-la-Reine',         landmark: 'southern Paris' },
  { slug: 'chatenay-malabry',      service: 'Serrurier',    name: 'Châtenay-Malabry',       landmark: 'southern Paris suburbs' },
  { slug: 'chatillon',             service: 'Plombier',     name: 'Châtillon',              landmark: 'southern Paris' },
  { slug: 'chaville',              service: 'Électricien',  name: 'Chaville',               landmark: 'the Fausses-Reposes forest' },
  { slug: 'clamart',               service: 'Serrurier',    name: 'Clamart',                landmark: 'southwestern Paris' },
  { slug: 'clichy',                service: 'Plombier',     name: 'Clichy',                 landmark: 'the Seine river' },
  { slug: 'colombes',              service: 'Électricien',  name: 'Colombes',               landmark: 'northwestern Paris' },
  { slug: 'courbevoie',            service: 'Serrurier',    name: 'Courbevoie',             landmark: 'La Défense skyscrapers' },
  { slug: 'fontenay-aux-roses',    service: 'Plombier',     name: 'Fontenay-aux-Roses',     landmark: 'southern Paris suburbs' },
  { slug: 'garches',               service: 'Électricien',  name: 'Garches',                landmark: 'western Paris suburbs' },
  { slug: 'gennevilliers',         service: 'Serrurier',    name: 'Gennevilliers',          landmark: 'the Seine harbor' },
  { slug: 'issy-les-moulineaux',   service: 'Plombier',     name: 'Issy-les-Moulineaux',    landmark: 'southwestern Paris' },
  { slug: 'la-garenne-colombes',   service: 'Électricien',  name: 'La Garenne-Colombes',    landmark: 'northwestern Paris' },
  { slug: 'le-plessis-robinson',   service: 'Serrurier',    name: 'Le Plessis-Robinson',    landmark: 'southern Paris suburbs' },
  { slug: 'levallois-perret',      service: 'Plombier',     name: 'Levallois-Perret',       landmark: 'the Seine river' },
  { slug: 'malakoff',              service: 'Électricien',  name: 'Malakoff',               landmark: 'southern Paris' },
  { slug: 'marnes-la-coquette',    service: 'Serrurier',    name: 'Marnes-la-Coquette',     landmark: 'the Versailles forest' },
  { slug: 'meudon',                service: 'Plombier',     name: 'Meudon',                 landmark: 'the Seine valley from Meudon terrace' },
  { slug: 'montrouge',             service: 'Électricien',  name: 'Montrouge',              landmark: 'southern Paris' },
  { slug: 'nanterre',              service: 'Serrurier',    name: 'Nanterre',               landmark: 'La Défense towers' },
  { slug: 'neuilly-sur-seine',     service: 'Plombier',     name: 'Neuilly-sur-Seine',      landmark: 'the Bois de Boulogne' },
  { slug: 'puteaux',               service: 'Électricien',  name: 'Puteaux',                landmark: 'La Défense and the Seine' },
  { slug: 'rueil-malmaison',       service: 'Serrurier',    name: 'Rueil-Malmaison',        landmark: 'western Paris hills' },
  { slug: 'saint-cloud',           service: 'Plombier',     name: 'Saint-Cloud',            landmark: 'the Saint-Cloud park overlooking Paris' },
  { slug: 'sceaux',                service: 'Électricien',  name: 'Sceaux',                 landmark: 'the Sceaux castle park' },
  { slug: 'suresnes',              service: 'Serrurier',    name: 'Suresnes',               landmark: 'Mont Valérien hill' },
  { slug: 'vanves',                service: 'Plombier',     name: 'Vanves',                 landmark: 'southern Paris' },
  { slug: 'vaucresson',            service: 'Électricien',  name: 'Vaucresson',             landmark: 'western Paris forest' },
  { slug: 'ville-davray',          service: 'Serrurier',    name: "Ville-d'Avray",          landmark: "Corot's ponds" },
  { slug: 'villeneuve-la-garenne', service: 'Plombier',     name: 'Villeneuve-la-Garenne',  landmark: 'the Seine river' },
  { slug: 'rueil',                 service: 'Électricien',  name: 'Rueil',                  landmark: 'western Paris hills' },
]

function buildPrompt(city) {
  return `Stunning aerial drone panoramic view of ${city.name}, a city in the western suburbs of Paris, France. Wide cityscape showing the rooftops, streets, buildings and neighborhoods of ${city.name} at golden hour sunset. Warm orange and golden light, beautiful sky with soft clouds, photorealistic, professional drone photography, ultra wide angle, 16:9 landscape format, sharp focus, 4k, no people, no text.`
}

async function callReplicate(prompt) {
  const res = await fetch('https://api.replicate.com/v1/models/black-forest-labs/flux-schnell/predictions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
      Prefer: 'wait',
    },
    body: JSON.stringify({
      input: {
        prompt,
        width: 1280,
        height: 720,
        num_outputs: 1,
        num_inference_steps: 4,
        output_format: 'jpg',
        output_quality: 90,
      },
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Replicate API error ${res.status}: ${err}`)
  }

  let prediction = await res.json()

  // Polling si pas encore fini
  while (prediction.status !== 'succeeded' && prediction.status !== 'failed') {
    await new Promise(r => setTimeout(r, 2500))
    const poll = await fetch(prediction.urls.get, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
    })
    prediction = await poll.json()
  }

  if (prediction.status === 'failed') {
    throw new Error(`Génération échouée : ${prediction.error}`)
  }

  return Array.isArray(prediction.output) ? prediction.output[0] : prediction.output
}

async function downloadImage(url, dest) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Téléchargement échoué : ${url}`)
  const buffer = await res.arrayBuffer()
  fs.writeFileSync(dest, Buffer.from(buffer))
}

async function main() {
  console.log(`\n🚀 Génération de ${CITIES.length} images — villes du 92\n`)

  let done = 0
  let failed = 0

  for (const city of CITIES) {
    const dest = path.join(OUTPUT_DIR, `${city.slug}.jpg`)

    if (fs.existsSync(dest)) {
      console.log(`⏭️  ${city.name} — déjà générée, on passe`)
      done++
      continue
    }

    let attempts = 0
    let success = false
    while (attempts < 5 && !success) {
      try {
        process.stdout.write(`⏳ ${city.name}… `)
        const prompt = buildPrompt(city)
        const imageUrl = await callReplicate(prompt)
        await downloadImage(imageUrl, dest)
        console.log(`✅`)
        done++
        success = true
      } catch (err) {
        attempts++
        if (err.message.includes('429') && attempts < 5) {
          const wait = 12000 * attempts
          console.log(`⏸ rate limit, attente ${wait/1000}s…`)
          await new Promise(r => setTimeout(r, wait))
        } else {
          console.log(`❌ ${err.message}`)
          failed++
          break
        }
      }
    }

    // Pause fixe entre chaque image
    await new Promise(r => setTimeout(r, 11000))
  }

  console.log(`\n📊 Résultat : ${done} générées, ${failed} échouées`)
  console.log(`📁 Images dans : public/camion/\n`)
}

main()
