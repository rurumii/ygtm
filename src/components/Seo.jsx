import { useEffect } from 'react'

const ORIGIN = 'https://ygtm.io'

function setMeta(selector, create, value) {
  let el = document.head.querySelector(selector)
  if (!value) {
    el?.remove()
    return
  }
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

export default function Seo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    document.title = title
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }

    const canonical = setMeta('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    }, !noindex)
    canonical?.setAttribute('href', ORIGIN + path)

    const robots = setMeta('meta[name="robots"]', () => {
      const m = document.createElement('meta')
      m.name = 'robots'
      return m
    }, noindex)
    robots?.setAttribute('content', 'noindex')
  }, [title, description, path, noindex])
  return null
}
