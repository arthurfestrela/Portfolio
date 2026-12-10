import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '@/lib/motion'

const POSES = [
  { id: '#hero', x: '108vw', y: '40vh', rotate: -40, scale: 0.6 },
  { id: '#work', x: '-8vw', y: '30vh', rotate: 12, scale: 0.7 },
  { id: '#tech', x: '78vw', y: '4vh', rotate: -30, scale: 0.5 },
  { id: '#ai', x: '62vw', y: '10vh', rotate: 8, scale: 1.15 },
  { id: '#about', x: '-6vw', y: '52vh', rotate: -6, scale: 0.8 },
  { id: '#certs', x: '74vw', y: '20vh', rotate: 22, scale: 0.6 },
  { id: '#contact', x: '76vw', y: '6vh', rotate: 18, scale: 0.5 },
]

export function TravelingMark() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      const [first, ...rest] = POSES
      gsap.set(el, { x: first.x, y: first.y, rotate: first.rotate, scale: first.scale, autoAlpha: 0 })
      const reveal = () => gsap.to(el, { autoAlpha: 1, duration: 1.2, delay: 0.6 })
      if (document.documentElement.dataset.ready) reveal()
      else window.addEventListener('site:ready', reveal, { once: true })

      rest.forEach((pose) => {
        if (!document.querySelector(pose.id)) return
        gsap.to(el, {
          x: pose.x,
          y: pose.y,
          rotate: pose.rotate,
          scale: pose.scale,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: pose.id, start: 'top 95%', end: 'top 15%', scrub: 1.2 },
        })
      })
      gsap.to('.mark-star', { rotate: 360, duration: 14, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      return () => window.removeEventListener('site:ready', reveal)
    })
  })

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed top-0 left-0 z-0 w-[min(28vw,420px)] opacity-0 max-md:hidden"
      aria-hidden="true"
    >
      <span className="mark-a block font-display leading-[0.8] text-accent" />
      <svg viewBox="0 0 24 24" className="mark-star absolute top-[2%] right-[-4%] w-[34%] text-accent">
        <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" fill="currentColor" />
      </svg>
    </div>
  )
}
