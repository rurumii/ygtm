import { asset } from '../config.js'

// variant:
//   'block'  (default) photo with a solid orange block offset behind it
//   'arch'   arch-shaped photo inside a thin orange outline
//   'plain'  just the photo, lightly rounded
export default function Portrait({ variant = 'block', alt = '', priority = false, className = '' }) {
  const img = (
    <img
      src={asset('portrait.png')}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      className="h-full w-full object-cover object-top"
    />
  )

  if (variant === 'arch') {
    return (
      <div className={`rounded-t-[999px] rounded-b-md border-2 border-accent p-2.5 md:p-3 ${className}`}>
        <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-sm bg-accent">{img}</div>
      </div>
    )
  }

  if (variant === 'plain') {
    return <div className={`aspect-[4/5] overflow-hidden rounded-md bg-raised ${className}`}>{img}</div>
  }

  return (
    <div className={`pb-4 pr-4 md:pb-5 md:pr-5 ${className}`}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm bg-accent md:translate-x-5 md:translate-y-5"
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-raised">{img}</div>
      </div>
    </div>
  )
}
