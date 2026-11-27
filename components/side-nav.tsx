'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { navItems } from '@/lib/site'
import { SearchOverlay } from '@/components/search-overlay'

export function SideNav() {
  const pathname = usePathname()
  const [active, setActive] = useState<string>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const isHome = pathname === '/'
  const current = isHome ? active : pathname === '/community' ? 'community' : ''

  const links = (
    <ul className="flex flex-col gap-0.5 text-sm leading-snug">
      {navItems.map((item) => (
        <li key={item.id}>
          <a
            href={item.id === 'community' ? '/community' : isHome ? `#${item.id}` : `/#${item.id}`}
            onClick={() => setMenuOpen(false)}
            aria-current={current === item.id ? (isHome ? 'location' : 'page') : undefined}
            className={
              current === item.id
                ? 'underline decoration-1 underline-offset-[3px]'
                : 'hover:underline hover:decoration-1 hover:underline-offset-[3px]'
            }
          >
            {item.label}
          </a>
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            setSearchOpen(true)
          }}
          className="hover:underline hover:decoration-1 hover:underline-offset-[3px]"
        >
          Search
        </button>
      </li>
    </ul>
  )

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed left-5 top-[168px] z-40 hidden text-background mix-blend-difference lg:block"
      >
        {links}
      </nav>

      <div className="fixed right-4 top-4 z-40 lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="bg-background px-2 py-1 text-sm"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="fixed inset-x-0 top-0 z-30 border-b bg-background px-4 pb-6 pt-14 lg:hidden"
        >
          {links}
        </nav>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
