;(() => {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isHome = document.body.dataset.page === 'home'

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'buddhism-ai', label: 'Buddhism x AI' },
    { id: 'community', label: 'Community' },
    { id: 'about', label: 'About' },
  ]

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  /* ---------- Active section in the side nav ---------- */

  const sideNav = document.querySelector('nav[aria-label="Primary"]')
  const ACTIVE = ['underline', 'decoration-1', 'underline-offset-[3px]']
  const INACTIVE = ['hover:underline', 'hover:decoration-1', 'hover:underline-offset-[3px]']

  function setActive(id) {
    document.querySelectorAll('nav[aria-label="Primary"] a').forEach((link) => {
      const target = link.getAttribute('href').split('#')[1] || (link.href.includes('community') ? 'community' : '')
      const on = target === id
      link.classList.remove(...(on ? INACTIVE : ACTIVE))
      link.classList.add(...(on ? ACTIVE : INACTIVE))
      if (on) link.setAttribute('aria-current', isHome ? 'location' : 'page')
      else link.removeAttribute('aria-current')
    })
  }

  if (isHome && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    navItems.forEach((item) => {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    })
  }

  /* ---------- Mobile menu ---------- */

  const menuButton = document.querySelector('button[aria-controls="mobile-menu"]')
  let mobileMenu = null

  function closeMenu() {
    if (!mobileMenu) return
    mobileMenu.remove()
    mobileMenu = null
    menuButton.textContent = 'Menu'
    menuButton.setAttribute('aria-expanded', 'false')
  }

  function openMenu() {
    mobileMenu = document.createElement('nav')
    mobileMenu.id = 'mobile-menu'
    mobileMenu.setAttribute('aria-label', 'Primary')
    mobileMenu.className = 'fixed inset-x-0 top-0 z-30 border-b bg-background px-4 pb-6 pt-14 lg:hidden'
    mobileMenu.innerHTML = sideNav.innerHTML
    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu()
    })
    mobileMenu.querySelector('button').addEventListener('click', () => {
      closeMenu()
      openSearch()
    })
    menuButton.parentElement.after(mobileMenu)
    menuButton.textContent = 'Close'
    menuButton.setAttribute('aria-expanded', 'true')
  }

  menuButton?.addEventListener('click', () => (mobileMenu ? closeMenu() : openMenu()))

  /* ---------- Search overlay ---------- */

  function buildSearchIndex() {
    const index = navItems.map((item) => ({
      label: item.label,
      kind: 'Page',
      href: item.id === 'community' ? '/community.html' : `/index.html#${item.id}`,
    }))
    document.querySelectorAll('#buddhism-ai article').forEach((article) => {
      const title = article.querySelector('h3')?.childNodes[0]?.textContent.trim()
      const tag = article.querySelector('span')?.textContent.trim()
      const href = article.querySelector('a')?.getAttribute('href')
      if (title) index.push({ label: title, kind: `Buddhism x AI — ${tag}`, href })
    })
    document.querySelectorAll('#community article').forEach((article) => {
      const title = article.querySelector('h3')?.textContent.trim()
      const tag = article.querySelector('.pl-4')?.textContent.replace(/[()]/g, '').trim()
      if (title) index.push({ label: title, kind: `Community — ${tag}`, href: '/index.html#community' })
    })
    index.push({ label: 'Community directory', kind: 'Community', href: '/community.html' })
    index.push({ label: 'Contact us', kind: 'About', href: '/index.html#contact' })
    return index
  }

  let searchOverlay = null
  const searchIndex = buildSearchIndex()

  function closeSearch() {
    if (!searchOverlay) return
    searchOverlay.remove()
    searchOverlay = null
    document.removeEventListener('keydown', onSearchKey)
  }

  function onSearchKey(event) {
    if (event.key === 'Escape') closeSearch()
  }

  function renderResults(list, query) {
    const q = query.trim().toLowerCase()
    const results = q
      ? searchIndex.filter((r) => r.label.toLowerCase().includes(q) || r.kind.toLowerCase().includes(q))
      : searchIndex
    if (results.length === 0) {
      list.innerHTML = `<li class="py-3 text-sm text-muted-foreground">No results for &ldquo;${escapeHtml(query)}&rdquo;</li>`
      return
    }
    list.innerHTML = results
      .map(
        (r) => `<li class="border-b border-foreground/15">
          <a href="${escapeHtml(r.href)}" class="flex items-baseline justify-between gap-6 py-3 hover:underline">
            <span class="text-sm uppercase">${escapeHtml(r.label)}</span>
            <span class="shrink-0 font-mono text-xs font-light text-muted-foreground">${escapeHtml(r.kind)}</span>
          </a>
        </li>`,
      )
      .join('')
  }

  function openSearch() {
    if (searchOverlay) return
    searchOverlay = document.createElement('div')
    searchOverlay.setAttribute('role', 'dialog')
    searchOverlay.setAttribute('aria-modal', 'true')
    searchOverlay.setAttribute('aria-label', 'Search Bodhi Lab')
    searchOverlay.className = 'fixed inset-0 z-50 flex flex-col bg-background px-4 py-6 md:px-5'
    searchOverlay.innerHTML = `
      <div class="flex items-center justify-between gap-4 border-b pb-3">
        <label for="site-search" class="sr-only">Search</label>
        <input id="site-search" type="search" placeholder="Search"
          class="w-full bg-transparent text-2xl uppercase tracking-wide placeholder:text-muted-foreground focus:outline-none md:text-4xl" />
        <button type="button" class="shrink-0 font-mono text-sm">Close &times;</button>
      </div>
      <ul class="mt-6 flex flex-col overflow-y-auto"></ul>`
    const input = searchOverlay.querySelector('input')
    const list = searchOverlay.querySelector('ul')
    renderResults(list, '')
    input.addEventListener('input', () => renderResults(list, input.value))
    searchOverlay.querySelector('button').addEventListener('click', closeSearch)
    list.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeSearch()
    })
    document.body.append(searchOverlay)
    document.addEventListener('keydown', onSearchKey)
    input.focus()
  }

  sideNav?.querySelector('button')?.addEventListener('click', openSearch)

  /* ---------- Contact and newsletter forms ---------- */

  const contactForm = document.querySelector('#contact form')
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault()
    const status = contactForm.querySelector('[role="status"]')
    const data = new FormData(contactForm)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    status.classList.remove('text-destructive')
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field.'
      status.classList.add('text-destructive')
      return
    }
    if (!EMAIL_PATTERN.test(email)) {
      status.textContent = 'Please enter a valid email address.'
      status.classList.add('text-destructive')
      return
    }
    status.textContent = `Thank you, ${name}. We will be in touch soon.`
    contactForm.reset()
  })

  const newsletterForm = document.querySelector('footer form')
  newsletterForm?.addEventListener('submit', (event) => {
    event.preventDefault()
    const status = newsletterForm.querySelector('[role="status"]')
    const email = String(new FormData(newsletterForm).get('email') || '').trim()
    status.textContent = EMAIL_PATTERN.test(email) ? 'You are on the list.' : 'Please enter a valid email.'
  })

  /* ---------- Who am I? chat ---------- */

  const whoButton = document.querySelector('button[aria-haspopup="dialog"]')
  const dialog = whoButton?.parentElement.querySelector('dialog')
  if (!whoButton || !dialog) return

  const QUESTION = 'Who am I?'
  const MAX_QUESTIONS = 5
  const label = whoButton.querySelector('span')
  let typingTimer = null

  function startTyping() {
    clearInterval(typingTimer)
    let index = 0
    label.innerHTML = '<span class="caret">|</span>'
    typingTimer = setInterval(() => {
      index += 1
      label.innerHTML = `${escapeHtml(QUESTION.slice(0, index))}<span class="caret">|</span>`
      if (index >= QUESTION.length) clearInterval(typingTimer)
    }, 70)
  }

  function stopTyping() {
    clearInterval(typingTimer)
    label.textContent = 'Explore Buddhism x AI'
  }

  whoButton.addEventListener('mouseenter', startTyping)
  whoButton.addEventListener('focus', startTyping)
  whoButton.addEventListener('mouseleave', stopTyping)
  whoButton.addEventListener('blur', stopTyping)

  const state = {
    messages: [],
    pending: false,
    error: '',
    asked: 0,
    stage: 'chat',
    email: '',
    emailSent: false,
  }

  function cleanMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/^\s*[*-]\s+/gm, '— ')
      .replace(/\*(.+?)\*/g, '$1')
      .trim()
  }

  dialog.innerHTML = `
    <div class="flex h-full flex-col">
      <header class="flex items-center justify-between border-b px-5 py-4">
        <h2 id="who-am-i-title" class="text-sm uppercase tracking-wide">${QUESTION}</h2>
        <div class="flex items-center gap-5 font-mono text-xs">
          <span data-remaining class="text-muted-foreground"></span>
          <button type="button" data-close class="underline-offset-4 hover:underline">Close</button>
        </div>
      </header>
      <div data-scroll class="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-6" aria-live="polite"></div>
      <form data-ask class="flex items-end gap-4 border-t px-5 py-4">
        <label for="who-am-i-input" class="sr-only">Your question</label>
        <textarea id="who-am-i-input" rows="1" placeholder="Ask another question"
          class="max-h-32 flex-1 resize-none bg-transparent font-mono text-sm leading-relaxed outline-none placeholder:text-muted-foreground"></textarea>
        <button type="submit" class="border-b pb-0.5 font-mono text-xs disabled:opacity-40" disabled>Ask &gt;</button>
      </form>
    </div>`

  const remainingEl = dialog.querySelector('[data-remaining]')
  const scrollEl = dialog.querySelector('[data-scroll]')
  const askForm = dialog.querySelector('[data-ask]')
  const textarea = askForm.querySelector('textarea')
  const askButton = askForm.querySelector('button')

  function render() {
    remainingEl.hidden = state.stage !== 'chat'
    remainingEl.textContent = `${MAX_QUESTIONS - state.asked} of ${MAX_QUESTIONS} left`
    askForm.hidden = state.stage !== 'chat'
    askForm.classList.toggle('flex', state.stage === 'chat')
    askButton.disabled = state.pending || !textarea.value.trim()

    let html = ''
    if (state.messages.length === 0) {
      html += `<p class="font-mono text-sm leading-relaxed text-muted-foreground">Ask the oldest question. A teacher trained on the Dharma will answer. You have five questions.</p>`
    }
    html += state.messages
      .map((m) =>
        m.role === 'user'
          ? `<div class="flex flex-col items-end gap-1"><span class="font-mono text-xs text-muted-foreground">You</span><p class="max-w-[85%] bg-foreground px-3 py-2 text-sm leading-relaxed text-background">${escapeHtml(m.text)}</p></div>`
          : `<div class="flex flex-col gap-1"><span class="font-mono text-xs text-muted-foreground">Bodhi</span><p class="whitespace-pre-line font-mono text-sm leading-relaxed">${escapeHtml(m.text)}</p></div>`,
      )
      .join('')
    if (state.pending && state.stage === 'chat') {
      html += `<p class="font-mono text-sm text-muted-foreground">Sitting with your question<span class="caret">...</span></p>`
    }
    if (state.stage === 'email') {
      html += `<div class="flex flex-col gap-4 border-t pt-6">
        <form data-waitlist class="flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <p class="text-sm uppercase tracking-wide">Five questions asked.</p>
            <p class="font-mono text-sm leading-relaxed text-muted-foreground">Leave your email for 100 free credits. You will be on the waitlist.</p>
          </div>
          <label for="waitlist-email" class="sr-only">Email address</label>
          <div class="flex items-end gap-4">
            <input id="waitlist-email" type="email" required autocomplete="email" placeholder="you@example.com" value="${escapeHtml(state.email)}"
              class="flex-1 border-b bg-transparent pb-1.5 font-mono text-sm outline-none placeholder:text-muted-foreground" />
            <button type="submit" ${state.pending ? 'disabled' : ''} class="border-b pb-1.5 font-mono text-xs disabled:opacity-50">${state.pending ? 'Sending' : 'Join &gt;'}</button>
          </div>
        </form>
      </div>`
    }
    if (state.stage === 'done') {
      html += `<div class="flex flex-col gap-4 border-t pt-6"><div class="flex flex-col gap-1">
        <p class="text-sm uppercase tracking-wide">You are on the waitlist.</p>
        <p class="font-mono text-sm leading-relaxed text-muted-foreground">100 free credits are reserved for ${escapeHtml(state.email)}.${
          state.emailSent ? ' A confirmation is on its way from om@bodhilab.io.' : ' We will write to you from om@bodhilab.io.'
        }</p>
      </div></div>`
    }
    if (state.error) {
      html += `<p role="alert" class="font-mono text-xs text-muted-foreground">${escapeHtml(state.error)}</p>`
    }
    scrollEl.innerHTML = html
    scrollEl.querySelector('[data-waitlist]')?.addEventListener('submit', joinWaitlist)
    scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' })
  }

  async function ask(question) {
    const text = question.trim()
    if (!text || state.pending || state.asked >= MAX_QUESTIONS) return
    state.error = ''
    textarea.value = ''
    state.messages.push({ role: 'user', text })
    state.asked += 1
    state.pending = true
    render()
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      if (res.status === 429) {
        state.asked = MAX_QUESTIONS
        state.stage = 'email'
        return
      }
      if (!res.ok) throw new Error(data && data.error)
      state.messages.push({ role: 'teacher', text: cleanMarkdown(data.reply) })
      const serverUsed = MAX_QUESTIONS - (typeof data.remaining === 'number' ? data.remaining : MAX_QUESTIONS)
      state.asked = Math.max(state.asked, serverUsed)
      if (state.asked >= MAX_QUESTIONS) state.stage = 'email'
    } catch (err) {
      state.asked = Math.max(state.asked - 1, 0)
      state.error = (err && err.message) || 'Something went quiet. Try again.'
    } finally {
      state.pending = false
      render()
    }
  }

  async function joinWaitlist(event) {
    event.preventDefault()
    state.email = event.target.querySelector('input').value.trim()
    state.error = ''
    state.pending = true
    render()
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: state.email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data && data.error)
      state.emailSent = Boolean(data.emailSent)
      state.stage = 'done'
    } catch (err) {
      state.error = (err && err.message) || 'Please try again.'
    } finally {
      state.pending = false
      render()
    }
  }

  textarea.addEventListener('input', () => {
    askButton.disabled = state.pending || !textarea.value.trim()
  })
  textarea.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (event.isComposing || event.keyCode === 229) return
    event.preventDefault()
    ask(textarea.value)
  })
  askForm.addEventListener('submit', (event) => {
    event.preventDefault()
    ask(textarea.value)
  })

  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })

  whoButton.addEventListener('click', () => {
    dialog.showModal()
    if (state.messages.length === 0 && !state.pending) ask(QUESTION)
  })

  render()
})()
