const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SENDER = 'Bodhi Lab <om@bodhilab.io>'

function confirmationHtml() {
  return `<div style="font-family:Helvetica,Arial,sans-serif;color:#181817;background:#f3f3ef;padding:40px;line-height:1.6">
  <p style="letter-spacing:0.2em;font-size:12px;margin:0 0 24px">BODHI LAB</p>
  <h1 style="font-weight:400;font-size:24px;margin:0 0 16px">You are on the waitlist.</h1>
  <p style="margin:0 0 16px">Thank you for asking <em>Who am I?</em> with us.</p>
  <p style="margin:0 0 16px">100 free credits are reserved for you. We will write when your place opens.</p>
  <p style="margin:32px 0 0">Want less, suffer less.<br/>— Bodhi Lab</p>
</div>`
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    return Response.json({ ok: true, emailSent: false })
  }

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendKey}` },
    body: JSON.stringify({
      from: SENDER,
      to: email,
      subject: 'You are on the Bodhi Lab waitlist — 100 free credits',
      html: confirmationHtml(),
    }),
  }).catch(() => null)

  return Response.json({ ok: true, emailSent: Boolean(sent?.ok) })
}
