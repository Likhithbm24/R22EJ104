
export async function Log(stack, level, pkg, message) {
  const baseURL = import.meta.env.VITE_AFF_BASE_URL || ''
  const token = import.meta.env.VITE_AFF_TOKEN || ''
  if (!baseURL || !token) {
    return
  }
  try {
    await fetch(`${baseURL}/evaluation-service/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ stack, level, package: pkg, message })
    })
  } catch (e) {
    console.warn('log failed', e.message)
  }
}
