/** Son okunan bölüm, yalnızca bu sekmede ve depolamaya izin verilirse. */
const KEY = 'blog:bolum'

export function onRestore(refresh: () => void) {
  window.addEventListener('pageshow', refresh)
  return () => window.removeEventListener('pageshow', refresh)
}

export function lastSection() {
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function rememberSection(slug: string, id: string | null) {
  try {
    if (id) sessionStorage.setItem(KEY, `${slug}#${id}`)
    else if (lastSection()?.startsWith(`${slug}#`)) sessionStorage.removeItem(KEY)
  } catch {
    // Gizli gezintide de içindekiler ve okuma ilerlemesi çalışır.
  }
}
