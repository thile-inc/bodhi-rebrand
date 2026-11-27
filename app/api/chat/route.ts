import { cookies } from 'next/headers'

const CHAT_ENDPOINT = 'https://giac.ngo/api/v1/chat'
const MAX_QUESTIONS = 5
const COUNT_COOKIE = 'bl_questions'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 1000) : ''

  if (!message) {
    return Response.json({ error: 'Please write a question.' }, { status: 400 })
  }

  const cookieStore = await cookies()
  const asked = Number(cookieStore.get(COUNT_COOKIE)?.value ?? 0) || 0

  if (asked >= MAX_QUESTIONS) {
    return Response.json({ error: 'limit', remaining: 0 }, { status: 429 })
  }

  if (!process.env.JWT) {
    return Response.json({ error: 'The chat is not configured yet.' }, { status: 500 })
  }

  try {
    const upstream = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.JWT}`,
      },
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

    cookieStore.set(COUNT_COOKIE, String(nextCount), {
      httpOnly: true,
      sameSite: 'none',
      secure: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    })

    return Response.json({ reply, remaining: MAX_QUESTIONS - nextCount })
  } catch {
    return Response.json({ error: 'The teacher is quiet for a moment. Try again.' }, { status: 502 })
  }
}
