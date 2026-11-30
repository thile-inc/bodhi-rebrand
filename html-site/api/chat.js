const CHAT_ENDPOINT = 'https://giac.ngo/api/v1/chat'
const MAX_QUESTIONS = 5
const COUNT_COOKIE = 'bl_questions'

function readCount(request) {
  const header = request.headers.get('cookie') || ''
  const match = header.match(new RegExp(`(?:^|;\\s*)${COUNT_COOKIE}=(\\d+)`))
  return match ? Number(match[1]) || 0 : 0
}

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 1000) : ''

  if (!message) {
    return Response.json({ error: 'Please write a question.' }, { status: 400 })
  }

  const asked = readCount(request)
  if (asked >= MAX_QUESTIONS) {
    return Response.json({ error: 'limit', remaining: 0 }, { status: 429 })
  }

  if (!process.env.JWT) {
    return Response.json({ error: 'The chat is not configured yet.' }, { status: 500 })
  }

  try {
    const upstream = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.JWT}` },
      body: JSON.stringify({
        spaceId: 1,
        aiConfigId: 7,
        message,
        language: 'en',
        stream: false,
        userPersona: { name: 'Guest', age: 30, gender: 'male', style: 'friendly' },
      }),
      signal: AbortSignal.timeout(60_000),
    })

    if (!upstream.ok) {
      return Response.json({ error: 'The teacher is quiet for a moment. Try again.' }, { status: 502 })
    }

    const data = await upstream.json()
    const reply = typeof data?.message === 'string' ? data.message : ''
    const nextCount = asked + 1

    return Response.json(
      { reply, remaining: MAX_QUESTIONS - nextCount },
      {
        headers: {
          'Set-Cookie': `${COUNT_COOKIE}=${nextCount}; Path=/; Max-Age=${60 * 60 * 24 * 30}; HttpOnly; Secure; SameSite=None`,
        },
      },
    )
  } catch {
    return Response.json({ error: 'The teacher is quiet for a moment. Try again.' }, { status: 502 })
  }
}
