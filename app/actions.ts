'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim().slice(0, 120)
  const email = String(formData.get('email') ?? '').trim().slice(0, 200)
  const message = String(formData.get('message') ?? '').trim().slice(0, 4000)

  if (!name || !email || !message) {
    return { status: 'error', message: 'Please fill in every field.' }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  return { status: 'success', message: `Thank you, ${name}. We will be in touch soon.` }
}

export async function subscribe(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const email = String(formData.get('email') ?? '').trim()
  if (!EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'Please enter a valid email.' }
  }
  return { status: 'success', message: 'You are on the list.' }
}
