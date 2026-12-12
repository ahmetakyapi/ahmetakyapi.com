/** Dünya sabit, kamera hareketli. Tüm noktalar birim kürede bir kez üretilir. */
export type Point = { x: number; y: number; z: number }
export const TAU = 2 * Math.PI
export const radians = (deg: number) => (deg * Math.PI) / 180

export function spherePoint(lat: number, lng: number): Point {
  const phi = radians(lat)
  const theta = radians(lng)
  return { x: Math.cos(phi) * Math.sin(theta), y: Math.sin(phi), z: Math.cos(phi) * Math.cos(theta) }
}

/** x ve y ekran pikseline çevrilir. z kameraya olan yönü korur, ufukta 0 olur. */
export function camera(yaw: number, tilt: number, radius: number, center: number) {
  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)
  const cosX = Math.cos(tilt)
  const sinX = Math.sin(tilt)
  return (point: Point, out: Point) => {
    const z = point.z * cosY - point.x * sinY
    out.x = center + radius * (point.x * cosY + point.z * sinY)
    out.y = center - radius * (point.y * cosX - z * sinX)
    out.z = point.y * sinX + z * cosX
    return out
  }
}

export const graticule = [
  ...Array.from({ length: 9 }, (_, i) => ({
    equator: i === 4,
    points: Array.from({ length: 91 }, (_, j) => spherePoint(i * 20 - 80, j * 4)),
  })),
  ...Array.from({ length: 18 }, (_, i) => ({
    equator: false,
    points: Array.from({ length: 61 }, (_, j) => spherePoint(j * 3 - 90, i * 20)),
  })),
]

/** Büyük daire yayının yüksekliği mesafeyle artar. Kısa bağlantılar dikleşmez. */
export function flightPath(a: Point, b: Point) {
  const angle = Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z)))
  const steps = 48
  const lift = Math.min(0.17, angle * 0.12)
  const samples = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    if (angle < 0.001) return a
    const scale = (1 + Math.sin(t * Math.PI) * lift) / Math.sin(angle)
    const u = Math.sin((1 - t) * angle) * scale
    const v = Math.sin(t * angle) * scale
    return { x: a.x * u + b.x * v, y: a.y * u + b.y * v, z: a.z * u + b.z * v }
  })
  return { samples, duration: 2.2 + angle * 2.3 }
}

/*
 * Kıtaların elle sadeleştirilmiş siluetleri (boylam, enlem). Her paralelde
 * yalnız karadan geçen aralıkları örnekleriz. Aralık kutuplara doğru açılır,
 * böylece izdüşümde kutuplar dolu bir lekeye dönüşmez.
 */
const shores: number[][] = [
  // Avrupa ve Asya
  [
    -9,36, -9,43, -2,43, -5,48, 3,51, 8,54, 9,57, 12,57, 12,54, 20,55,
    25,60, 20,64, 22,66, 17,63, 16,57, 13,55, 11,59, 5,58, 5,62, 14,67, 25,71,
    32,70, 40,67, 34,65, 41,65, 48,68, 62,69, 69,73, 73,69, 79,73, 104,77,
    113,73, 130,71, 142,72, 163,69, 180,68, 180,65, 168,60, 162,61, 156,51,
    155,57, 159,61, 143,59, 135,55, 141,52, 140,46, 130,42, 129,35, 126,35,
    125,40, 119,39, 122,36, 120,33, 122,30, 117,23, 109,21, 106,21, 109,12,
    105,9, 100,14, 100,7, 104,1, 101,2, 96,16, 90,22, 87,21, 81,16, 78,8,
    75,11, 72,20, 68,23, 66,25, 60,25, 56,27, 48,30, 50,26, 55,24, 56,26,
    60,22, 57,18, 51,16, 44,12, 41,17, 35,29, 36,36, 29,36, 26,38, 27,41,
    34,42, 40,41, 41,43, 36,45, 30,46, 28,42, 24,40, 23,37, 20,40, 14,45,
    12,44, 17,40, 16,38, 12,41, 8,44, 3,43, 0,39, -2,37,
  ],
  // Afrika
  [
    -17,15, -17,22, -10,29, -6,36, 11,37, 10,34, 19,31, 23,33, 30,31,
    33,31, 36,23, 40,16, 44,12, 51,12, 48,5, 42,0, 39,-5, 41,-11,
    35,-18, 36,-23, 32,-26, 28,-32, 20,-35, 16,-29, 12,-17, 13,-9, 9,-4,
    9,4, 5,5, 1,6, -7,4, -13,8,
  ],
  // Kuzey Amerika, Grönland
  [
    -168,65, -162,70, -150,71, -138,69, -127,70, -113,68, -97,69, -93,64,
    -95,59, -83,55, -77,54, -79,62, -68,58, -63,59, -55,52, -61,50, -65,49,
    -62,45, -69,44, -74,40, -75,36, -81,31, -80,25, -83,26, -85,30, -91,29,
    -97,27, -97,22, -94,18, -87,22, -86,16, -83,15, -82,9, -77,8, -76,7,
    -83,8, -89,13, -97,16, -105,20, -110,28, -115,31, -110,23, -116,27,
    -119,34, -124,41, -124,49, -133,55, -139,59, -149,60, -160,55, -158,60,
  ],
  [-74,76, -63,81, -32,84, -12,81, -21,74, -22,68, -44,59, -52,64, -55,73],
  [-80,73, -89,68, -77,65, -68,62, -62,67, -73,72],
  [-118,77, -115,71, -97,71, -101,76],
  [-95,82, -84,75, -73,77, -64,83],
  // Güney Amerika
  [
    -79,8, -72,12, -63,10, -52,4, -49,-1, -43,-2, -35,-6, -39,-14,
    -40,-20, -46,-24, -51,-30, -58,-35, -57,-38, -64,-42, -67,-50, -65,-55,
    -72,-54, -76,-47, -73,-37, -70,-25, -71,-18, -78,-11, -81,-5, -79,1,
  ],
  // Avustralya ve adalar
  [
    113,-22, 123,-16, 130,-12, 136,-12, 137,-17, 141,-17, 143,-10, 147,-18,
    153,-25, 152,-32, 148,-38, 140,-37, 134,-32, 125,-33, 116,-35,
  ],
  [166,-46, 172,-40, 174,-41, 169,-47],
  [173,-35, 178,-38, 175,-41],
  [130,-2, 139,-1, 146,-5, 151,-10, 138,-8],
  [105,-6, 114,-9, 119,-8, 109,-6],
  [109,2, 116,7, 119,2, 116,-4, 110,-3],
  [95,6, 103,1, 106,-6, 101,-4],
  [119,18, 123,18, 122,10],
  [122,10, 126,9, 126,6, 123,6],
  [130,32, 135,35, 141,41, 142,36, 137,34, 131,31],
  [140,43, 142,46, 145,44, 143,42],
  [80,10, 82,7, 80,6],
  [121,25, 122,23, 120,22],
  [49,-12, 50,-16, 47,-25, 44,-25, 44,-19],
  [-6,50, -2,53, -5,58, -2,58, 2,52, 0,51],
  [-10,51, -9,55, -6,55, -6,52],
  [-24,66, -15,66, -14,64, -22,63],
  [-85,23, -76,21, -74,19, -80,21],
  [-180,-79, -130,-74, -80,-72, -62,-63, -65,-76, -30,-77, -8,-71, 55,-66,
    95,-66, 140,-67, 167,-73, 180,-79, 180,-90, -180,-90],
]

export function landPoints(rows: number) {
  const dots: Point[] = []
  const step = 180 / rows
  for (let row = 0; row < rows; row++) {
    const lat = (row + 0.5) * step - 90
    const pitch = step / Math.cos(radians(lat))
    const origin = -180 + (row % 2) * pitch / 2
    for (const shore of shores) {
      const cuts: number[] = []
      for (let i = 0, j = shore.length - 2; i < shore.length; j = i, i += 2) {
        const y1 = shore[j + 1]
        const y2 = shore[i + 1]
        if ((y1 > lat) === (y2 > lat)) continue
        cuts.push(shore[j] + ((lat - y1) / (y2 - y1)) * (shore[i] - shore[j]))
      }
      cuts.sort((a, b) => a - b)
      for (let i = 0; i < cuts.length; i += 2) {
        const start = origin + Math.ceil((cuts[i] - origin) / pitch) * pitch
        for (let lng = start; lng < cuts[i + 1]; lng += pitch) dots.push(spherePoint(lat, lng))
      }
    }
  }
  return dots
}
