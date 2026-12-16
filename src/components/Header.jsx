import { Link } from 'react-router-dom'
import { asset } from '../config.js'
import ThemeToggle from './ThemeToggle.jsx'

const link = 'text-sm text-muted transition-colors hover:text-ink hidden sm:inline'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="mx-auto flex h-28 max-w-6xl items-center justify-between px-5 md:h-32 md:px-8">
        <Link to="/" aria-label="YGTM, home">
          <img src={asset('ygtm-wordmark.png')} alt="YGTM" className="h-[4.5rem] w-auto md:h-24" />
        </Link>
        <nav className="flex items-center gap-5 md:gap-8" aria-label="Main">
          <Link to="/#stack" className={link}>Stack</Link>
          <Link to="/#results" className={link}>Results</Link>
          <ThemeToggle />
          <Link
            to="/apply"
            className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-[filter] hover:brightness-110"
          >
            Apply
          </Link>
        </nav>
      </div>
    </header>
  )
}
