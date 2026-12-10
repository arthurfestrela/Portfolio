import { useRef } from 'react'
import { Arrow } from '@/components/ui/Arrow'
import { Clock } from '@/components/ui/Clock'
import { Star } from '@/components/ui/Star'
import { Magnetic } from '@/components/motion/Magnetic'
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from '@/lib/motion'

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const top = SplitText.create('.hero-top', { type: 'chars', mask: 'chars' })
        const low = SplitText.create('.hero-low', { type: 'chars', mask: 'chars' })
        const lead = SplitText.create('.hero-lead', { type: 'lines', mask: 'lines' })

        gsap.set([top.chars, low.chars], { yPercent: 105 })
        gsap.set(lead.lines, { yPercent: 105 })
        gsap.set('.hero-pop', { autoAlpha: 0, y: 24 })
        gsap.set('.hero-frame', { clipPath: 'inset(0 0 100% 0 round var(--round))' })
        gsap.set('.hero-photo', { yPercent: 40, autoAlpha: 0 })

        const tl = gsap.timeline({ paused: true })
        tl.to('.hero-frame', { clipPath: 'inset(0 0 0% 0 round var(--round))', duration: 1.2, ease: 'swap' })
          .to(top.chars, { yPercent: 0, duration: 1.1, stagger: 0.045 }, 0.35)
          .to(low.chars, { yPercent: 0, duration: 1.1, stagger: 0.045 }, 0.5)
          .to(lead.lines, { yPercent: 0, duration: 1, stagger: 0.08 }, 0.8)
          .to('.hero-pop', { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07 }, 0.9)
          .to('.hero-photo', { yPercent: 0, autoAlpha: 1, duration: 1.4 }, 0.55)

        const play = () => tl.play()
        if (document.documentElement.dataset.ready) play()
        else window.addEventListener('site:ready', play, { once: true })

        gsap.fromTo(
          '.hero-fill',
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'none',
            scrollTrigger: { trigger: '.hero-low-wrap', start: 'top 70%', end: 'bottom 15%', scrub: 0.6 },
          },
        )

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${window.innerHeight * 0.42}`, scrub: 0.5, invalidateOnRefresh: true },
          })
          .fromTo('.hero-photo-img', { filter: 'grayscale(0) contrast(1) brightness(1)' }, { filter: 'grayscale(1) contrast(1.5) brightness(0.9)', duration: 0.45 }, 0)
          .fromTo('.hero-sil', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.35)
          .fromTo('.hero-photo-img', { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0.6)
          .to('.hero-photo-inner', { yPercent: -6, scale: 1.04, duration: 1 }, 0)

        gsap.to('.hero-name', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })

        return () => {
          window.removeEventListener('site:ready', play)
          top.revert()
          low.revert()
          lead.revert()
          ScrollTrigger.refresh()
        }
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="hero" className="relative pt-[calc(var(--nav)+8px)]" aria-labelledby="hero-h">
      <div className="wrap pt-3 pb-3">
        <div className="hero-frame panel overflow-hidden px-[clamp(16px,3vw,48px)] pt-[clamp(20px,3vw,40px)] pb-[clamp(16px,2.4vw,36px)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="hero-pop tag">
              <Star className="size-3 text-accent-text" />
              Full Stack Developer — Bahia, Brasil
            </p>
            <p className="hero-pop tag max-sm:hidden">
              <span className="live-dot" aria-hidden="true" />
              <span className="name-case">DISPONÍVEL PARA PROJETOS</span>
            </p>
          </div>

          <h1 id="hero-h" className="hero-name display relative z-1 mt-[clamp(16px,2.5vw,36px)] flex flex-col text-mega text-ink">
            <span className="hero-top block">ARTHUR</span>
            <span className="hero-low-wrap relative block">
              <span className="hero-low outline-text block">ESTRELA</span>
              <span className="hero-fill pointer-events-none absolute inset-0 block text-accent [clip-path:inset(0_100%_0_0)]" aria-hidden="true">
                ESTRELA
              </span>
            </span>
          </h1>

          <div className="relative z-1 mt-[clamp(20px,3vw,44px)] flex flex-col items-start gap-6 md:max-w-[58%]">
            <p className="hero-lead max-w-[36rem] text-lead text-pretty text-ink-muted">
              Construo <strong className="font-semibold text-ink">produtos SaaS e experiências digitais</strong> que unem estética
              precisa e performance técnica — do primeiro protótipo ao deploy em produção.
            </p>
            <div className="hero-pop flex max-sm:w-full">
              <Magnetic>
                <a href="#work" className="btn btn--primary max-sm:w-full" data-cursor="link">
                  <span>Ver projetos</span>
                  <Arrow />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="hero-photo pointer-events-none absolute right-[clamp(8px,4vw,72px)] bottom-0 z-0 h-[86%] max-md:hidden" aria-hidden="true">
            <div className="hero-photo-inner relative h-full origin-bottom">
              <img
                src="/images/arthur.webp"
                alt=""
                width={390}
                height={707}
                decoding="async"
                fetchPriority="high"
                className="hero-photo-img h-full w-auto object-contain object-bottom"
              />
              <div className="hero-sil absolute inset-0 bg-accent opacity-0 [mask-image:url(/images/arthur.webp)] [mask-position:bottom] [mask-repeat:no-repeat] [mask-size:contain]" />
            </div>
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div className="hero-pop panel flex flex-col gap-2 px-6 py-5">
            <dt className="eyebrow">Base</dt>
            <dd className="display text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-none tabular-nums">14.86°S / 40.84°W — BA, BR</dd>
          </div>
          <div className="hero-pop panel flex flex-col gap-2 px-6 py-5">
            <dt className="eyebrow">Hora local</dt>
            <dd className="display text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-none tabular-nums">
              <Clock /> GMT-3
            </dd>
          </div>
          <div className="hero-pop panel flex flex-col gap-2 bg-petrol px-6 py-5 text-petrol-ink [border-color:var(--petrol)]">
            <dt className="eyebrow text-petrol-ink/75">Status</dt>
            <dd className="display flex items-center gap-3 text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-none">
              <span className="name-case">DISPONÍVEL PARA PROJETOS</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
