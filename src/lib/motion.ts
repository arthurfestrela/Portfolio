import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)

CustomEase.create('expo', '0.16, 1, 0.3, 1')
CustomEase.create('swap', '0.87, 0, 0.13, 1')
CustomEase.create('quart', '0.25, 1, 0.5, 1')

gsap.defaults({ ease: 'expo', duration: 1.1 })

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const FINE_POINTER = '(pointer: fine) and (hover: hover)'

export function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function announceReady() {
  document.documentElement.dataset.ready = 'true'
  window.dispatchEvent(new Event('site:ready'))
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
