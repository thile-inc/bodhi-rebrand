'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'

const QUESTION = 'Who am I?'
const MAX_QUESTIONS = 5

type Message = { role: 'user' | 'teacher'; text: string }
type Stage = 'chat' | 'email' | 'done'

function cleanMarkdown(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^\s*[*-]\s+/gm, '— ')
    .replace(/\*(.+?)\*/g, '$1')
    .trim()
}

export function WhoAmI() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState('')
  const [hovering, setHovering] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [asked, setAsked] = useState(0)
  const [stage, setStage] = useState<Stage>('chat')
  const [email, setEmail] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  useEffect(() => {
    if (!hovering) {
      setTyped('')
      return
    }
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setTyped(QUESTION.slice(0, index))
      if (index >= QUESTION.length) clearInterval(timer)
    }, 70)
    return () => clearInterval(timer)
  }, [hovering])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, pending, stage])

  function open() {
    dialogRef.current?.showModal()
    if (messages.length === 0 && !pending) ask(QUESTION)
  }

  async function ask(question: string) {
    const text = question.trim()
    if (!text || pending || asked >= MAX_QUESTIONS) return
    setError('')
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text }])
    setAsked((prev) => prev + 1)
    setPending(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      if (res.status === 429) {
        setAsked(MAX_QUESTIONS)
        setStage('email')
        return
      }
      if (!res.ok) throw new Error(data?.error)
      setMessages((prev) => [...prev, { role: 'teacher', text: cleanMarkdown(data.reply) }])
      const serverUsed = MAX_QUESTIONS - (typeof data.remaining === 'number' ? data.remaining : MAX_QUESTIONS)
      const used = Math.max(asked + 1, serverUsed)
      setAsked(used)
      if (used >= MAX_QUESTIONS) setStage('email')
    } catch (err) {
      setAsked((prev) => Math.max(prev - 1, 0))
      setError(err instanceof Error && err.message ? err.message : 'Something went quiet. Try again.')
    } finally {
      setPending(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    ask(input)
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    event.preventDefault()
    ask(input)
  }

  async function joinWaitlist(event: FormEvent) {
    event.preventDefault()
    setError('')
    setPending(true)
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error)
      setEmailSent(Boolean(data.emailSent))
      setStage('done')
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : 'Please try again.')
    } finally {
      setPending(false)
    }
  }

  const remaining = MAX_QUESTIONS - asked

  return (
    <>
      <button
        type="button"
        onClick={open}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        aria-haspopup="dialog"
        aria-label="Who am I? Ask the Bodhi Lab teacher"
        className="flex w-fit min-w-52 items-center justify-between gap-6 border-b pb-1.5 text-left font-mono text-xs font-light tracking-wide"
      >
        <span aria-hidden="true">
          {hovering ? (
            <>
              {typed}
              <span className="caret">|</span>
            </>
          ) : (
            'Explore Buddhism x AI'
          )}
        </span>
        <span aria-hidden="true">&gt;</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="who-am-i-title"
        className="m-auto h-[min(640px,90dvh)] w-[min(560px,calc(100vw-2rem))] bg-background p-0 text-foreground backdrop:bg-foreground/60"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between border-b px-5 py-4">
            <h2 id="who-am-i-title" className="text-sm uppercase tracking-wide">
              {QUESTION}
            </h2>
            <div className="flex items-center gap-5 font-mono text-xs">
              {stage === 'chat' && (
                <span className="text-muted-foreground">
                  {remaining} of {MAX_QUESTIONS} left
                </span>
              )}
              <button type="button" onClick={() => dialogRef.current?.close()} className="underline-offset-4 hover:underline">
                Close
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-6" aria-live="polite">
            {messages.length === 0 && (
              <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                Ask the oldest question. A teacher trained on the Dharma will answer. You have five questions.
              </p>
            )}
            {messages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'flex flex-col items-end gap-1' : 'flex flex-col gap-1'}>
                <span className="font-mono text-xs text-muted-foreground">
                  {message.role === 'user' ? 'You' : 'Bodhi'}
                </span>
                <p
                  className={
                    message.role === 'user'
                      ? 'max-w-[85%] bg-foreground px-3 py-2 text-sm leading-relaxed text-background'
                      : 'whitespace-pre-line font-mono text-sm leading-relaxed'
                  }
                >
                  {message.text}
                </p>
              </div>
            ))}
            {pending && stage === 'chat' && (
              <p className="font-mono text-sm text-muted-foreground">
                Sitting with your question<span className="caret">...</span>
              </p>
            )}

            {stage !== 'chat' && (
              <div className="flex flex-col gap-4 border-t pt-6">
                {stage === 'email' ? (
                  <form onSubmit={joinWaitlist} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm uppercase tracking-wide">Five questions asked.</p>
                      <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                        Leave your email for 100 free credits. You will be on the waitlist.
                      </p>
                    </div>
                    <label htmlFor="waitlist-email" className="sr-only">
                      Email address
                    </label>
                    <div className="flex items-end gap-4">
                      <input
                        id="waitlist-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        className="flex-1 border-b bg-transparent pb-1.5 font-mono text-sm outline-none placeholder:text-muted-foreground"
                      />
                      <button type="submit" disabled={pending} className="border-b pb-1.5 font-mono text-xs disabled:opacity-50">
                        {pending ? 'Sending' : 'Join >'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-col gap-1">
                    <p className="text-sm uppercase tracking-wide">You are on the waitlist.</p>
                    <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                      100 free credits are reserved for {email}.
                      {emailSent ? ' A confirmation is on its way from om@bodhilab.io.' : ' We will write to you from om@bodhilab.io.'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {error && (
              <p role="alert" className="font-mono text-xs text-muted-foreground">
                {error}
              </p>
            )}
          </div>

          {stage === 'chat' && (
            <form onSubmit={onSubmit} className="flex items-end gap-4 border-t px-5 py-4">
              <label htmlFor="who-am-i-input" className="sr-only">
                Your question
              </label>
              <textarea
                id="who-am-i-input"
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask another question"
                className="max-h-32 flex-1 resize-none bg-transparent font-mono text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
              />
              <button type="submit" disabled={pending || !input.trim()} className="border-b pb-0.5 font-mono text-xs disabled:opacity-40">
                Ask &gt;
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
