import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { FORM_ENDPOINT, LINKEDIN_URL } from '../config.js'

const field =
  'w-full rounded-sm border border-line bg-raised px-3.5 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent'
const label = 'mb-2 block text-sm font-medium'
const roles = ['Founder', 'Creator', 'Sales leader', 'Something else']

function Field({ id, title, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {title}
        {optional && <span className="ml-2 font-normal text-muted">optional</span>}
      </label>
      {children}
    </div>
  )
}

export default function Apply() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const doneRef = useRef(null)

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (data.nickname) return // honeypot: bots fill this, people never see it
    delete data.nickname

    setStatus('sending')
    try {
      if (!FORM_ENDPOINT) {
        if (!import.meta.env.DEV) throw new Error('VITE_FORM_ENDPOINT is not set')
        console.info('[dev] application:', data)
        await new Promise((r) => setTimeout(r, 500))
      } else {
        // text/plain keeps this a "simple" request, which Google Apps Script accepts without CORS preflight
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`)
        const out = await res.json().catch(() => null)
        if (out && out.ok === false) throw new Error(out.error || 'Form endpoint rejected the data')
      }
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <Seo
        title="Apply to work with me — YGTM"
        path="/apply"
        description="Tell Yurii Veremchuk about your outreach and what you want to change. Takes 2 minutes."
      />

      {status === 'sent' ? (
        <div className="max-w-xl">
          <h1
            ref={doneRef}
            tabIndex={-1}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight outline-none md:text-5xl"
          >
            Application sent.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Thanks. I’ll read it and reply to the email you gave.
          </p>
          <Link
            to="/"
            className="mt-8 inline-block text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
          >
            Back to the site
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
              Apply to work with me
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Tell me where you are with LinkedIn and email conversations today, and what you want to change.
              Takes 2 minutes.
            </p>
          </div>

          <form onSubmit={onSubmit} className="max-w-xl space-y-6">
            <Field id="name" title="Name">
              <input id="name" name="name" required autoComplete="name" className={field} />
            </Field>

            <Field id="email" title="Email">
              <input id="email" name="email" type="email" required autoComplete="email" className={field} />
            </Field>

            <Field id="linkedin" title="LinkedIn profile">
              <input
                id="linkedin"
                name="linkedin"
                required
                inputMode="url"
                autoComplete="url"
                placeholder="linkedin.com/in/…"
                className={field}
              />
            </Field>

            <Field id="company" title="Company or website" optional>
              <input id="company" name="company" autoComplete="organization" className={field} />
            </Field>

            <fieldset>
              <legend className={label}>I’m a</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {roles.map((r, i) => (
                  <label key={r} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="role"
                      value={r}
                      defaultChecked={i === 0}
                      className="h-4 w-4 accent-accent"
                    />
                    {r}
                  </label>
                ))}
              </div>
            </fieldset>

            <Field id="offer" title="What do you sell, and to whom?">
              <textarea id="offer" name="offer" required rows={3} className={field} />
            </Field>

            <Field id="outreach" title="How do you do outreach today?" optional>
              <textarea id="outreach" name="outreach" rows={3} className={field} />
            </Field>

            <Field id="goal" title="What would a good result look like in 3 months?">
              <textarea id="goal" name="goal" required rows={3} className={field} />
            </Field>

            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Leave this empty
                <input name="nickname" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {status === 'error' && (
              <p role="alert" className="text-accent-strong">
                The form didn’t send. Try again, or message me on{' '}
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-sm bg-accent px-6 py-3.5 font-medium text-accent-ink transition-[filter] hover:brightness-110 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send application'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
