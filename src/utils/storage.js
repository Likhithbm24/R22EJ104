const KEY = 'shortlinks'

export function loadLinks() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (e) {
    console.error('loadLinks error', e)
    return []
  }
}

export function saveLinks(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}
