export type City = {
  name: string
  zone: string
  lat: number
  lng: number
  tone: 1 | 2 | 3 | 4
  size?: number
  labelDir?: 'above' | 'below'
}

/** Bağlantıların uçları bu dizideki sıraya göre tanımlı. */
export const CITIES: readonly City[] = [
  { name: 'İstanbul', zone: 'Europe/Istanbul', lat: 41.01, lng: 28.98, tone: 1, size: 4 },
  { name: 'New York', zone: 'America/New_York', lat: 40.71, lng: -74.01, tone: 1, size: 4 },
  { name: 'Tokyo', zone: 'Asia/Tokyo', lat: 35.68, lng: 139.69, tone: 2, size: 4 },
  { name: 'Londra', zone: 'Europe/London', lat: 51.51, lng: -0.13, tone: 3, size: 3.5 },
  { name: 'Sidney', zone: 'Australia/Sydney', lat: -33.87, lng: 151.21, tone: 4, size: 3.5 },
  { name: 'Singapur', zone: 'Asia/Singapore', lat: 1.35, lng: 103.82, tone: 3 },
  { name: 'Dubai', zone: 'Asia/Dubai', lat: 25.2, lng: 55.27, tone: 1, size: 3.5 },
  { name: 'Mumbai', zone: 'Asia/Kolkata', lat: 19.07, lng: 72.88, tone: 2, labelDir: 'below' },
  { name: 'Seul', zone: 'Asia/Seoul', lat: 37.57, lng: 126.98, tone: 4 },
  { name: 'São Paulo', zone: 'America/Sao_Paulo', lat: -23.55, lng: -46.63, tone: 2 },
  { name: 'Meksiko', zone: 'America/Mexico_City', lat: 19.43, lng: -99.13, tone: 4 },
  { name: 'Johannesburg', zone: 'Africa/Johannesburg', lat: -26.2, lng: 28.04, tone: 1 },
  { name: 'Lagos', zone: 'Africa/Lagos', lat: 6.52, lng: 3.38, tone: 3, size: 2.5 },
]

/** Küre birkaç tam tur dönmüş olsa bile en fazla yarım tur ilerle. */
export function nearestYaw(yaw: number, longitude: number) {
  const delta = -(longitude * Math.PI) / 180 - yaw
  return yaw + Math.atan2(Math.sin(delta), Math.cos(delta))
}

export type CityPoint = {
  x: number
  y: number
  z: number
  label?: { x: number; y: number; w: number; h: number }
}

/** Görünen etiketin kendisi öncelikli. Birden çok nokta dokunma alanına
 * girerse en yakınını seç, kürenin arka yüzünü yok say. */
export function cityAt(points: CityPoint[], x: number, y: number, radius: number) {
  let nearest = -1
  let distance = radius
  for (const [index, point] of points.entries()) {
    if (point.z <= 0.08) continue
    const label = point.label
    if (label && x >= label.x && x <= label.x + label.w && y >= label.y && y <= label.y + label.h) {
      return index
    }
    const d = Math.hypot(x - point.x, y - point.y)
    if (d < distance) {
      nearest = index
      distance = d
    }
  }
  return nearest
}
