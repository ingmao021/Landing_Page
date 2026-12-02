import './style.css'
import { posts } from './data/posts.js'

// ─────────────────────────────────────────────
//  Datos de la sección "About me"
// ─────────────────────────────────────────────
const facts = [
  { emoji: '📍', title: 'Pasto, Nariño', text: 'I live in a cold and green city in the south of Colombia.' },
  { emoji: '🏠', title: 'My family', text: 'I live with my aunt and my cousin, my support team.' },
  { emoji: '🏃', title: 'Sports lover', text: 'I go running, practice athletics and play futsal with my friends.' },
  { emoji: '💻', title: 'Tech explorer', text: 'I experiment with new technologies, apps and tools on my laptop.' },
  { emoji: '🌱', title: 'Worker & entrepreneur', text: 'I work in the countryside and sell personal care products.' },
  { emoji: '🚀', title: 'My goal', text: 'To specialize in software development and become an IT leader.' },
]

// ─────────────────────────────────────────────
//  Utilidades
// ─────────────────────────────────────────────
const $ = (selector) => document.querySelector(selector)
const $$ = (selector) => [...document.querySelectorAll(selector)]

const stripTags = (html) => html.replace(/<[^>]*>/g, '')

function readingTime(post) {
  const text = post.content.map((block) => (block.type === 'list' ? block.items.join(' ') : block.text)).join(' ')
  const words = stripTags(text).trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 180))
}

const badgeFor = (post) =>
  post.type === 'mandatory'
    ? `<span class="rounded-full bg-navy-900 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white uppercase">Mandatory</span>`
    : `<span class="rounded-full bg-navy-50 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-navy-700 uppercase">Personal</span>`

// ─────────────────────────────────────────────
//  Render: tarjetas "About me"
// ─────────────────────────────────────────────
function renderFacts() {
  $('#facts-grid').innerHTML = facts
    .map(
      (fact) => `
      <div class="reveal group rounded-2xl border border-navy-100 bg-white/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-navy-300 hover:shadow-xl hover:shadow-navy-900/10">
        <div class="grid h-12 w-12 place-items-center rounded-xl bg-navy-50 text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">${fact.emoji}</div>
        <h3 class="mt-4 text-lg font-bold">${fact.title}</h3>
        <p class="mt-1.5 leading-relaxed text-ink">${fact.text}</p>
      </div>`,
    )
    .join('')
}

// ─────────────────────────────────────────────
//  Render: tarjetas de posts (con filtro)
// ─────────────────────────────────────────────
function renderCards(filter = 'all') {
  const list = filter === 'all' ? posts : posts.filter((post) => post.type === filter)

  $('#posts-grid').innerHTML = list
    .map(
      (post) => `
      <a href="#${post.id}"
         class="group relative flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-300 hover:shadow-2xl hover:shadow-navy-900/10">
        <div class="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-navy-200/0 blur-2xl transition-colors duration-500 group-hover:bg-navy-200/60"></div>
        <div class="relative flex items-center justify-between">
          <span class="text-4xl transition-transform duration-300 group-hover:scale-110">${post.emoji}</span>
          ${badgeFor(post)}
        </div>
        <p class="relative mt-6 text-xs font-bold tracking-widest text-navy-500 uppercase">Post ${post.number} · ${post.category}</p>
        <h3 class="relative mt-2 text-xl leading-snug font-bold transition-colors group-hover:text-navy-600">${post.title}</h3>
        <p class="relative mt-3 flex-1 leading-relaxed text-ink">${post.excerpt}</p>
        <div class="relative mt-6 flex items-center justify-between text-sm">
          <span class="text-neutral-600">${readingTime(post)} min read</span>
          <span class="font-semibold text-navy-700">Read post <span class="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span></span>
        </div>
      </a>`,
    )
    .join('')
}

function setupFilters() {
  $$('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.filter-chip').forEach((c) => c.classList.toggle('is-active', c === chip))
      renderCards(chip.dataset.filter)
    })
  })
}

// ─────────────────────────────────────────────
//  Render: artículos completos
// ─────────────────────────────────────────────
function renderBlock(block) {
  if (block.type === 'list') {
    return `<ul>${block.items.map((item) => `<li>${item}</li>`).join('')}</ul>`
  }
  return `<p>${block.text}</p>`
}

function renderArticles() {
  $('#articles').innerHTML = posts
    .map((post, index) => {
      const next = posts[index + 1]
      return `
      <article id="${post.id}" class="reveal rounded-3xl border border-navy-100 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy-900/5 sm:p-10">
        <header>
          <div class="flex flex-wrap items-center gap-3">
            <span class="grid h-12 w-12 place-items-center rounded-2xl bg-navy-50 text-2xl">${post.emoji}</span>
            <p class="text-xs font-bold tracking-widest text-navy-500 uppercase">Post ${post.number} of ${posts.length} · ${post.category}</p>
            ${badgeFor(post)}
          </div>
          <h2 class="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">${post.title}</h2>
          <p class="mt-3 text-sm text-neutral-600">By Mao · ${readingTime(post)} min read</p>
        </header>

        <div class="post-body mt-4">
          ${post.content.map(renderBlock).join('')}
        </div>

        <aside class="mt-8 rounded-2xl border border-navy-100 bg-navy-50/60 p-5 backdrop-blur">
          <p class="text-sm font-bold text-navy-900">📘 New words from this post</p>
          <ul class="mt-3 flex flex-wrap gap-2">
            ${post.vocabulary
              .map(
                ([en, es]) => `
              <li class="rounded-full border border-navy-100 bg-white px-3 py-1.5 text-sm transition hover:border-navy-300 hover:bg-navy-50">
                <strong class="text-navy-900">${en}</strong> <span class="text-neutral-600">· ${es}</span>
              </li>`,
              )
              .join('')}
          </ul>
        </aside>

        <footer class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-100 pt-6 text-sm font-semibold">
          <a href="#posts" class="nav-link">↑ All posts</a>
          ${
            next
              ? `<a href="#${next.id}" class="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-700 hover:shadow-lg hover:shadow-navy-900/25">
                  Next: ${next.title.length > 32 ? next.title.slice(0, 32) + '…' : next.title}
                  <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>`
              : `<span class="text-navy-700">Thanks for reading! 🙌</span>`
          }
        </footer>
      </article>`
    })
    .join('')
}

// ─────────────────────────────────────────────
//  Estadísticas del hero
// ─────────────────────────────────────────────
function renderStats() {
  $('#stat-posts').textContent = posts.length
  const totalWords = posts.reduce((sum, post) => sum + post.vocabulary.length, 0)
  const el = $('#stat-words')
  let current = 0
  const step = () => {
    current += 1
    el.textContent = current
    if (current < totalWords) setTimeout(step, 45)
  }
  step()
}

// ─────────────────────────────────────────────
//  Menú móvil
// ─────────────────────────────────────────────
function setupMobileMenu() {
  const button = $('#menu-button')
  const menu = $('#mobile-menu')

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open)
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    $('#icon-open').classList.toggle('hidden', open)
    $('#icon-close').classList.toggle('hidden', !open)
  }

  button.addEventListener('click', () => setOpen(menu.classList.contains('hidden')))
  $$('.mobile-link').forEach((link) => link.addEventListener('click', () => setOpen(false)))
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) setOpen(false)
  })
}

// ─────────────────────────────────────────────
//  Scroll: sombra del nav, barra de progreso, botón arriba
// ─────────────────────────────────────────────
function setupScrollEffects() {
  const nav = $('#site-nav')
  const progress = $('#progress-bar')
  const backToTop = $('#back-to-top')
  let ticking = false

  const update = () => {
    const y = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`
    nav.classList.toggle('nav-scrolled', y > 10)

    const show = y > 600
    backToTop.classList.toggle('opacity-0', !show)
    backToTop.classList.toggle('translate-y-4', !show)
    backToTop.classList.toggle('pointer-events-none', !show)
    ticking = false
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    },
    { passive: true },
  )
  update()
}

// ─────────────────────────────────────────────
//  Enlace activo del nav según la sección visible
// ─────────────────────────────────────────────
function setupActiveNav() {
  const links = $$('.nav-link[data-nav]')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const current = entry.target.dataset.section
        links.forEach((link) => link.classList.toggle('is-active', link.dataset.nav === current))
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  $$('[data-section]').forEach((section) => observer.observe(section))
}

// ─────────────────────────────────────────────
//  Animación de aparición
// ─────────────────────────────────────────────
function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 },
  )
  $$('.reveal').forEach((el) => observer.observe(el))
}

// ─────────────────────────────────────────────
//  Inicio
// ─────────────────────────────────────────────
renderFacts()
renderCards()
renderArticles()
renderStats()
setupFilters()
setupMobileMenu()
setupScrollEffects()
setupActiveNav()
setupReveal()
$('#year').textContent = new Date().getFullYear()
