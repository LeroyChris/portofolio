import { useState } from 'react'
import profile from './content/profile.json'

const projectModules = import.meta.glob('./content/projects/*.json', { eager: true })
const projects = Object.values(projectModules)
  .map((m) => m.default)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

const nav = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight text-white">
            {profile.name}
          </a>
          <div className="flex gap-6 text-sm">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-slate-400 transition hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        © {YEAR} {profile.name}
      </footer>
    </div>
  )
}

function Hero() {
  return (
    <section className="grid items-center gap-10 pt-32 pb-20 md:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-emerald-400">
          {profile.location}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-emerald-400"
          >
            Inquire / Hire me
          </a>
          <a
            href={profile.cv}
            download
            className="rounded-lg border border-white/15 px-5 py-2.5 font-medium text-white transition hover:border-white/40"
          >
            Download CV
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-5 py-2.5 text-slate-300 transition hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
      {profile.photo && (
        <img
          src={profile.photo}
          alt={profile.name}
          className="mx-auto aspect-square w-56 rounded-2xl object-cover ring-1 ring-white/10 sm:w-64"
        />
      )}
    </section>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-white/10 py-16">
      <h2 className="text-2xl font-semibold text-white">About</h2>
      <div className="mt-5 max-w-2xl space-y-4 text-slate-300">
        {profile.about
          .split('\n')
          .filter(Boolean)
          .map((p, i) => (
            <p key={i}>{p}</p>
          ))}
      </div>
      <p className="mt-6 text-sm text-slate-400">
        Languages: {profile.languages}
      </p>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-white/10 py-16">
      <h2 className="text-2xl font-semibold text-white">Projects</h2>
      {projects.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-white/15 p-10 text-center">
          <p className="text-slate-300">Belum ada project yang tampil.</p>
          <a href="/admin/" className="mt-3 inline-block text-emerald-400 hover:underline">
            Tambah project pertama lewat CMS →
          </a>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={`${p.title}-${p.order ?? i}`}
              className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="font-semibold text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-300">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(p.stack || []).map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-300"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-4 text-sm">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-emerald-300"
                  >
                    Code
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-emerald-300"
                  >
                    Live
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10 py-16">
      <h2 className="text-2xl font-semibold text-white">Contact</h2>
      <p className="mt-2 text-slate-400">Punya pertanyaan atau tawaran? Kirim pesan.</p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <a href={`mailto:${profile.email}`} className="text-emerald-400 hover:underline">
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-slate-300 hover:text-white"
        >
          LinkedIn
        </a>
      </div>
      <form onSubmit={onSubmit} className="mt-6 max-w-xl space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm text-slate-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2 text-white outline-none focus:border-emerald-400"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm text-slate-300">
            Pesan
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2 text-white outline-none focus:border-emerald-400"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-lg bg-emerald-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
        >
          {status === 'sending' ? 'Mengirim…' : 'Kirim pesan'}
        </button>
        <p aria-live="polite" className="text-sm">
          {status === 'success' && (
            <span className="text-emerald-400">Pesan terkirim. Terima kasih!</span>
          )}
          {status === 'error' && (
            <span className="text-rose-400">Gagal kirim, coba lagi</span>
          )}
        </p>
      </form>
    </section>
  )
}