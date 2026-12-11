import { createContext, useContext, useEffect, useState } from 'react'
import profile from './content/profile.json'
import { ui } from './i18n'

const projectModules = import.meta.glob('./content/projects/*.json', { eager: true })
const projects = Object.entries(projectModules)
  .map(([path, mod]) => ({ ...mod.default, _slug: path.split('/').pop().replace('.json', '') }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

const YEAR = new Date().getFullYear()

// Resolve a bilingual field ({ en, id }) for the current language.
const tr = (v, lang) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.en) : v)

const Ctx = createContext({ lang: 'id', t: ui.id })
const useCtx = () => useContext(Ctx)

function readKey(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [lang, setLang] = useState(() => (readKey('lang', 'id') === 'en' ? 'en' : 'id'))
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.lang = lang
    try {
      localStorage.setItem('theme', theme)
      localStorage.setItem('lang', lang)
    } catch {
      /* storage disabled — session-only */
    }
  }, [theme, lang])

  const t = ui[lang] || ui.en

  return (
    <Ctx.Provider value={{ lang, t }}>
      <div className="min-h-screen bg-canvas">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme((v) => (v === 'dark' ? 'light' : 'dark'))}
          onToggleLang={() => setLang((v) => (v === 'id' ? 'en' : 'id'))}
        />
        <main id="top" className="scroll-mt-20">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </Ctx.Provider>
  )
}

function Header({ theme, onToggleTheme, onToggleLang }) {
  const { lang, t } = useCtx()
  const mono = (profile.name.split(' ')[0][0] + profile.name.split(' ').at(-1)[0]).toLowerCase()
  const linkClass = 'transition hover:text-accent-text'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-canvas/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" aria-label={profile.name} className="text-2xl font-extrabold leading-none tracking-tight text-ink">
          {mono}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden gap-6 text-sm font-bold text-mute sm:flex">
          {Object.entries(t.nav).map(([key, label]) => (
            <a key={key} href={`#${key}`} className={linkClass}>
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'id' ? 'Switch to English' : 'Switch to Indonesian'}
            className="rounded-md border border-outline px-3 py-1.5 text-xs font-bold text-ink transition hover:border-accent hover:text-accent-text"
          >
            {lang === 'id' ? 'EN' : 'ID'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={lang === 'id' ? 'Ganti tema' : 'Toggle theme'}
            className="grid h-9 w-9 place-items-center rounded-md border border-outline text-ink transition hover:border-accent hover:text-accent-text"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>
    </header>
  )
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  )
}

function Hero() {
  const { lang, t } = useCtx()
  return (
    <section className="bg-canvas pb-20 pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">{t.hero.note}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-body">{tr(profile.tagline, lang)}</p>
          <p className="mt-2 text-sm text-mute">{tr(profile.location, lang)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-on-accent transition hover:bg-accent-strong"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href={profile.cv}
              download
              className="rounded-full border border-outline px-6 py-3 text-sm font-bold text-ink transition hover:border-ink"
            >
              {t.hero.ctaCv}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-bold text-accent-text hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            className="mx-auto aspect-square w-48 rounded-full object-cover ring-2 ring-accent/40 sm:w-56"
          />
        )}
      </div>
    </section>
  )
}

function Section({ id, caption, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">{caption}</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

function About() {
  const { lang, t } = useCtx()
  return (
    <Section id="about" caption={t.sec.about[0]} title={t.sec.about[1]}>
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-body">
          {tr(profile.about, lang)
            .split('\n')
            .filter(Boolean)
            .map((p, i) => (
              <p key={i}>{p}</p>
            ))}
        </div>
        <div className="rounded-lg bg-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-mute">{t.labels.languages}</p>
          <p className="mt-2 text-sm font-bold text-ink">{tr(profile.languages, lang)}</p>
        </div>
      </div>
    </Section>
  )
}

function Projects() {
  const { lang, t } = useCtx()
  return (
    <Section id="projects" caption={t.sec.projects[0]} title={t.sec.projects[1]}>
      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-outline p-10 text-center text-mute">
          {t.labels.empty}{' '}
          <a href="/admin/" className="font-bold text-accent-text hover:underline">
            {t.labels.emptyCta}
          </a>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={`${p.order ?? i}`}
              className="flex flex-col rounded-lg border border-hairline bg-card p-6 transition hover:border-accent/50"
            >
              <h3 className="text-lg font-bold text-ink">{tr(p.title, lang)}</h3>
              <p className="mt-2 flex-1 text-sm text-mute">{tr(p.description, lang)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(p.stack || []).map((s) => (
                  <li key={s} className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-body">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-5 text-sm font-bold">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-accent-text hover:underline">
                    {t.labels.code}
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="text-accent-text hover:underline">
                    {t.labels.live}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  )
}

function ExpList({ title, items }) {
  const { lang } = useCtx()
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-mute">{title}</p>
      <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
        {(items || []).map((e, i) => (
          <li key={i} className="py-5">
            <p className="text-xs font-bold uppercase tracking-wide text-mute">{tr(e.period, lang)}</p>
            <h3 className="mt-1 font-bold text-ink">{tr(e.role, lang)}</h3>
            <p className="text-sm font-bold text-accent-text">{e.org}</p>
            <p className="text-xs text-mute">{tr(e.location, lang)}</p>
            {tr(e.points, lang)?.length > 0 && (
              <ul className="mt-2 space-y-1 text-sm text-body">
                {tr(e.points, lang).map((pt, j) => (
                  <li key={j} className="pl-4 -indent-4">
                    — {pt}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Experience() {
  const { t } = useCtx()
  const all = profile.experience || []
  return (
    <Section id="experience" caption={t.sec.experience[0]} title={t.sec.experience[1]}>
      <div className="grid gap-10 md:grid-cols-2">
        <ExpList title={t.labels.professional} items={all.filter((e) => e.type === 'Professional')} />
        <ExpList title={t.labels.organization} items={all.filter((e) => e.type !== 'Professional')} />
      </div>
    </Section>
  )
}

function Skills() {
  const { lang, t } = useCtx()
  return (
    <Section id="skills" caption={t.sec.skills[0]} title={t.sec.skills[1]}>
      <div className="grid gap-5 sm:grid-cols-3">
        {(profile.skills || []).map((g, i) => (
          <div key={i} className="rounded-lg bg-surface p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-mute">{tr(g.group, lang)}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full bg-card px-3 py-1 text-xs font-bold text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  const { lang, t } = useCtx()
  const ed = profile.education || {}
  return (
    <Section id="education" caption={t.sec.education[0]} title={t.sec.education[1]}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-hairline bg-card p-6">
          <h3 className="font-bold text-ink">{ed.school}</h3>
          <p className="mt-1 text-sm text-body">{tr(ed.degree, lang)}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-mute">{tr(ed.period, lang)}</p>
          {ed.gpa && (
            <p className="mt-2 text-sm font-bold text-accent-text">
              {t.labels.gpa} {ed.gpa}
            </p>
          )}
          {ed.honors && <p className="mt-1 text-sm text-mute">{tr(ed.honors, lang)}</p>}
        </div>
        <ul className="divide-y divide-hairline border-t border-hairline">
          {(profile.achievements || []).map((a, i) => (
            <li key={i} className="py-4">
              <p className="font-bold text-ink">{tr(a.title, lang)}</p>
              <p className="mt-1 text-sm text-mute">{tr(a.detail, lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Contact() {
  const { t } = useCtx()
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
    <section id="contact" className="scroll-mt-20 border-t border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">{t.sec.contact[0]}</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.sec.contact[1]}</h2>
        <p className="mt-2 text-mute">{t.labels.contactIntro}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
          <a href={`mailto:${profile.email}`} className="text-accent-text hover:underline">
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-body hover:text-accent-text">
            LinkedIn
          </a>
        </div>
        <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-xs font-bold uppercase tracking-wider text-mute">
              {t.labels.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-md border border-outline bg-card px-4 py-3 text-ink outline-none focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-xs font-bold uppercase tracking-wider text-mute">
              {t.labels.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-md border border-outline bg-card px-4 py-3 text-ink outline-none focus:border-accent"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-on-accent transition hover:bg-accent-strong disabled:opacity-60"
          >
            {status === 'sending' ? t.form.sending : t.form.send}
          </button>
          <p aria-live="polite" className="text-sm">
            {status === 'success' && <span className="text-accent-text">{t.form.success}</span>}
            {status === 'error' && <span className="text-danger">{t.form.error}</span>}
          </p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useCtx()
  const linkClass = 'transition hover:text-accent-text'
  return (
    <footer className="border-t border-hairline bg-canvas py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-center sm:flex-row sm:text-left">
        <div className="text-xs font-bold uppercase tracking-wider text-mute">
          <p>
            © {YEAR} {profile.name}
          </p>
          <p className="mt-1 font-normal normal-case tracking-normal">{t.footer.note}</p>
        </div>
        <div className="flex gap-5 text-xs font-bold uppercase tracking-wider text-mute">
          <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
            LinkedIn
          </a>
          <a href={profile.cv} download className={linkClass}>
            CV
          </a>
        </div>
      </div>
    </footer>
  )
}
