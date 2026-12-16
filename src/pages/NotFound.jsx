import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Seo title="Page not found — YGTM" path="/404" noindex />
      <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl">
        Page not found.
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted">This address doesn’t lead anywhere.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-sm bg-accent px-6 py-3.5 font-medium text-accent-ink transition-[filter] hover:brightness-110"
      >
        Back to the home page
      </Link>
    </div>
  )
}
