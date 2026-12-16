import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Portrait from '../components/Portrait.jsx'
import { asset, LINKEDIN_URL, VIDEO_ID } from '../config.js'
import { logos, testimonials } from '../data.js'

const wrap = 'mx-auto max-w-6xl px-5 md:px-8'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const button =
  'inline-block rounded-sm bg-accent px-6 py-3.5 font-medium text-accent-ink transition-[filter] hover:brightness-110'

function Hero() {
  return (
    <section id="hero" className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16`}>
      <div>
        <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block">Win the inbox.</span>{' '}
          <span className="block">Win the customer.</span>{' '}
          <span className="mt-3 block text-accent-display">This is Your Go-To-Market.</span>
        </h1>

        <div className="mt-10 max-w-lg space-y-4 text-lg leading-relaxed text-muted">
          <p>I help founders and creators win where deals actually start:</p>
          <p className="font-display text-2xl font-medium text-ink">LinkedIn DMs. Email inboxes.</p>
          <p>Because every customer starts as a conversation.</p>
        </div>

        <Link to="/apply" className={`${button} mt-10`}>
          Apply to work with me
        </Link>
      </div>

      <div className="w-full max-w-xs sm:max-w-sm lg:max-w-none">
        <Portrait alt="Yurii Veremchuk" priority />
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="scroll-mt-32 border-t border-line py-16 md:py-24">
      <div className={wrap}>
        <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
          Trusted across the modern GTM ecosystem.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Teams and tools I’ve worked with to turn conversations into pipeline.
        </p>

        <div className="mt-12 aspect-video w-full overflow-hidden rounded-sm bg-raised">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title="Yurii Veremchuk on YouTube"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <ul className="mt-16 grid grid-cols-3 items-center gap-x-8 gap-y-10 md:grid-cols-6">
          {logos.map((logo) => (
            <li key={logo.name} className="flex h-8 items-center justify-center">
              <img
                src={asset(logo.src)}
                alt={logo.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain opacity-60 brightness-0 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section id="results" className="scroll-mt-32 border-t border-line py-16 md:py-24">
      <div className={wrap}>
        <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
          Results speak louder than claims.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Helping founders turn conversations into customers.
        </p>

        <ul className="mt-12 border-t border-line">
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="grid gap-5 border-b border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10 md:py-10"
            >
              <div className="flex items-center gap-3 md:items-start">
                <img
                  src={asset(t.avatar)}
                  alt=""
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full bg-raised object-cover"
                />
                <p className="leading-snug">
                  <span className="block font-medium">{t.name}</span>
                  {t.org && <span className="block text-sm text-muted">{t.org}</span>}
                </p>
              </div>

              <blockquote className="max-w-2xl">
                {t.result && (
                  <p className="mb-3 flex items-baseline gap-3 font-display text-2xl font-semibold leading-tight md:text-3xl">
                    <span aria-hidden="true" className="relative top-[-0.15em] h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                    {t.result}
                  </p>
                )}
                <p className="font-serif text-lg leading-relaxed text-ink/90 md:text-xl md:leading-relaxed">
                  “{t.quote}”
                </p>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ApplyCta() {
  return (
    <section id="apply" className="scroll-mt-32 border-t border-line py-16 md:py-24">
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_20rem]`}>
        <div>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Ready to win more conversations?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            You already have attention — content, outbound, or both. I’ll help you turn it into pipeline
            through better LinkedIn conversations and emails.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/apply" className={button}>
              Apply to work with me
            </Link>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-sm border border-ink/40 px-6 py-3.5 font-medium transition-colors hover:border-accent hover:text-accent-strong"
            >
              <LinkedInIcon />
              Follow me on LinkedIn
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">Applying takes 2 minutes.</p>
        </div>

        <div className="order-first mx-auto w-full max-w-[16rem] md:order-none lg:max-w-none">
          <Portrait />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="YGTM — Yurii Veremchuk"
        path="/"
        description="Win the inbox. Win the customer. Yurii Veremchuk helps founders turn LinkedIn conversations and emails into pipeline."
      />
      <Hero />
      <Stack />
      <Results />
      <ApplyCta />
    </>
  )
}
