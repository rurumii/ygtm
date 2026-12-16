import { LINKEDIN_URL } from '../config.js'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted md:flex-row md:justify-between md:px-8">
        <p>© 2026 Yurii Veremchuk</p>
        <p>Winning your business starts by winning someone’s inbox. YGTM.</p>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  )
}
