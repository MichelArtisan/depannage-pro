export interface GeoResult {
  city: string
  country: string
  region: string
}

export async function geolocate(ip: string): Promise<GeoResult> {
  // IPs locales / privées → pas de géoloc
  if (!ip || ip === '::1' || ip.startsWith('127.') || ip.startsWith('192.168.') || ip.startsWith('10.')) {
    return { city: 'Local', country: 'Local', region: 'Local' }
  }
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?lang=fr&fields=status,city,country,regionName`, {
      signal: AbortSignal.timeout(3000),
    })
    const data = await res.json()
    if (data.status === 'success') {
      return { city: data.city || 'Inconnu', country: data.country || 'Inconnu', region: data.regionName || 'Inconnu' }
    }
  } catch {}
  return { city: 'Inconnu', country: 'Inconnu', region: 'Inconnu' }
}

export function parseUserAgent(ua: string) {
  let device = 'desktop'
  if (/mobile/i.test(ua)) device = 'mobile'
  else if (/tablet|ipad/i.test(ua)) device = 'tablet'

  let browser = 'Autre'
  if (/edg/i.test(ua)) browser = 'Edge'
  else if (/chrome/i.test(ua)) browser = 'Chrome'
  else if (/firefox/i.test(ua)) browser = 'Firefox'
  else if (/safari/i.test(ua)) browser = 'Safari'

  let os = 'Autre'
  if (/windows/i.test(ua)) os = 'Windows'
  else if (/android/i.test(ua)) os = 'Android'
  else if (/iphone|ipad/i.test(ua)) os = 'iOS'
  else if (/mac/i.test(ua)) os = 'Mac'
  else if (/linux/i.test(ua)) os = 'Linux'

  return { device, browser, os }
}
