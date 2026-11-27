'use client'

import { useEffect, useRef, useState } from 'react'

const TYPE_SPEED_MS = 70

export function TypingLink({ href, text }: { href: string; text: string }) {
  const [count, setCount] = useState(text.length)
  const [typing, setTyping] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = null
  }

  useEffect(() => stop, [])

  const startTyping = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    stop()
    setTyping(true)
    setCount(0)
    timerRef.current = setInterval(() => {
      setCount((c) => {
        if (c + 1 >= text.length) {
          stop()
          setTyping(false)
          return text.length
        }
        return c + 1
      })
    }, TYPE_SPEED_MS)
  }

  return (
    <a
      href={href}
      onMouseEnter={startTyping}
      onFocus={startTyping}
      aria-label={text}
      className="flex w-fit items-center gap-6 border-b pb-1.5 font-mono text-xs font-light tracking-wide"
    >
      <span aria-hidden="true" className="relative">
        <span className="invisible">{text}</span>
        <span className="absolute inset-0 whitespace-nowrap">
          {text.slice(0, count)}
          {typing && <span className="caret ml-px inline-block h-[1em] w-px translate-y-[0.15em] bg-foreground" />}
        </span>
      </span>
      <span aria-hidden="true">&gt;</span>
    </a>
  )
}
