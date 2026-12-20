import { useEffect, useRef, useState } from 'react'

/**
 * HoverPreview — Netflix-style film card: still image that crossfades to a
 * muted looping mood reel after a short hover delay.
 *
 * Age-gated: previews only play once the visitor has confirmed 18+ via the
 * site's age modal (which persists to localStorage). No prop plumbing needed —
 * the gate is read fresh at hover time so it stays in sync across components.
 */
export default function HoverPreview({
  src,
  video,
  alt,
  eager = false,
  delay = 420,
}: {
  src: string
  video?: string
  alt: string
  eager?: boolean
  delay?: number
}) {
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)

  const clear = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }
  useEffect(() => clear, [])

  const enter = () => {
    if (!video) return
    try {
      if (localStorage.getItem('velvet-age') !== 'yes') return
    } catch {
      return
    }
    clear()
    timer.current = window.setTimeout(() => setPlaying(true), delay)
  }

  const leave = () => {
    clear()
    setPlaying(false)
  }

  return (
    <span className="hover-preview" onMouseEnter={enter} onMouseLeave={leave}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      {playing && (
        <video
          className="hover-preview-video"
          src={video}
          muted
          loop
          autoPlay
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </span>
  )
}
