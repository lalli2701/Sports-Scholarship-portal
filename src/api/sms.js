export async function sendCoachSms(to, message) {
  const res = await fetch('/api/coach/sms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, message })
  })
  if (!res.ok) {
    let errMsg = 'Failed to send SMS'
    try {
      const err = await res.json()
      if (err?.error) errMsg = err.error
    } catch {}
    throw new Error(errMsg)
  }
  return res.json()
}
