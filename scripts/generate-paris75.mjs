/**
 * Génération des 20 photos héro — arrondissements Paris 75
 * Usage : REPLICATE_API_TOKEN=xxx node scripts/generate-paris75.mjs
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'camion')

const API_TOKEN = process.env.REPLICATE_API_TOKEN
if (!API_TOKEN) {
  console.error('❌ Manque : REPLICATE_API_TOKEN=xxx node scripts/generate-paris75.mjs')
  process.exit(1)
}

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true })

const ARRONDISSEMENTS = [
  { slug: 'paris-1er',  name: 'Paris 1st arrondissement', landmark: 'the Louvre museum and Tuileries garden' },
  { slug: 'paris-2e',   name: 'Paris 2nd arrondissement', landmark: 'the Bourse de Commerce and Les Halles' },
  { slug: 'paris-3e',   name: 'Paris 3rd arrondissement', landmark: 'the Marais district and Place des Vosges' },
  { slug: 'paris-4e',   name: 'Paris 4th arrondissement', landmark: 'Notre-Dame cathedral and Île de la Cité' },
  { slug: 'paris-5e',   name: 'Paris 5th arrondissement', landmark: 'the Panthéon and Latin Quarter' },
  { slug: 'paris-6e',   name: 'Paris 6th arrondissement', landmark: 'the Luxembourg Gardens and Saint-Germain-des-Prés' },
  { slug: 'paris-7e',   name: 'Paris 7th arrondissement', landmark: 'the Eiffel Tower and Champ de Mars' },
  { slug: 'paris-8e',   name: 'Paris 8th arrondissement', landmark: 'the Arc de Triomphe and Champs-Élysées' },
  { slug: 'paris-9e',   name: 'Paris 9th arrondissement', landmark: 'the Opéra Garnier and Grands Boulevards' },
  { slug: 'paris-10e',  name: 'Paris 10th arrondissement', landmark: 'Canal Saint-Martin and Gare du Nord' },
  { slug: 'paris-11e',  name: 'Paris 11th arrondissement', landmark: 'Place de la Bastille and Oberkampf' },
  { slug: 'paris-12e',  name: 'Paris 12th arrondissement', landmark: 'the Bois de Vincennes and Place de la Nation' },
  { slug: 'paris-13e',  name: 'Paris 13th arrondissement', landmark: 'the Bibliothèque Nationale de France and Chinatown' },
  { slug: 'paris-14e',  name: 'Paris 14th arrondissement', landmark: 'the Catacombes and Montparnasse tower' },
  { slug: 'paris-15e',  name: 'Paris 15th arrondissement', landmark: 'Tour Montparnasse and the Seine river' },
  { slug: 'paris-16e',  name: 'Paris 16th arrondissement', landmark: 'the Trocadéro and Eiffel Tower view' },
  { slug: 'paris-17e',  name: 'Paris 17th arrondissement', landmark: 'the Palais des Congrès and Batignolles' },
  { slug: 'paris-18e',  name: 'Paris 18th arrondissement', landmark: 'the Sacré-Cœur basilica on Montmartre hill' },
  { slug: 'paris-19e',  name: 'Paris 19th arrondissement', landmark: 'the Parc des Buttes-Chaumont and Canal de l Ourcq' },
  { slug: 'paris-20e',  name: 'Paris 20th arrondissement', landmark: 'Père Lachaise cemetery and Belleville' },
]

function buildPrompt(arr) {
  return `Stunning aerial drone panoramic view of ${arr.name}, Paris, France, featuring ${arr.landmark}. Wide cityscape showing the iconic Haussmann buildings, rooftops and streets of Paris at golden hour sunset. Warm orange and golden light, beautiful Parisian sky, photorealistic, professional drone photography, ultra wide angle, 16:9 landscape format, sharp focus, 4k, no people, no text, no watermark.`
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

  while (prediction.status !== 'succeeded' && prediction.status !== 'failed') {
    await new Promise(r => setTimeout(r, 2500))
    const poll = await fetch(prediction.urls.get, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
    })
    prediction = await poll.json()
  }

  if (prediction.status === 'failed') throw new Error(`Échoué : ${prediction.error}`)
  return Array.isArray(prediction.output) ? prediction.output[0] : prediction.output
}

async function downloadImage(url, dest) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Téléchargement échoué : ${url}`)
  const buffer = await res.arrayBuffer()
  fs.writeFileSync(dest, Buffer.from(buffer))
}

async function main() {
  console.log(`\n🚀 Génération de ${ARRONDISSEMENTS.length} images — Paris 75\n`)
  let done = 0, failed = 0

  for (const arr of ARRONDISSEMENTS) {
    const dest = path.join(OUTPUT_DIR, `${arr.slug}.jpg`)

    if (fs.existsSync(dest)) {
      console.log(`⏭️  ${arr.name} — déjà générée`)
      done++
      continue
    }

    let attempts = 0, success = false
    while (attempts < 5 && !success) {
      try {
        process.stdout.write(`⏳ ${arr.name}… `)
        const imageUrl = await callReplicate(buildPrompt(arr))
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

    await new Promise(r => setTimeout(r, 11000))
  }

  console.log(`\n📊 Résultat : ${done} générées, ${failed} échouées`)
  console.log(`📁 Images dans : public/camion/\n`)
}

main()
