import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '@/lib/motion'

const SRC = '/images/arthur-char.webp'
const W = 972
const H = 1617

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`

const FRAG = `
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform float t;
uniform float blink;
uniform vec2 look;
const vec2 size = vec2(${W}.0, ${H}.0);

float ell(vec2 px, vec2 c, vec2 r) {
  vec2 d = (px - c) / r;
  return 1.0 - smoothstep(0.6, 1.0, length(d));
}

void main() {
  vec2 px = uv * size;
  float breath = sin(t * 1.45) * 0.5 + 0.5;
  float body = smoothstep(1250.0, 560.0, px.y) * (1.0 - smoothstep(170.0, 40.0, px.x)) * (1.0 - smoothstep(860.0, 960.0, px.x));
  float shoulders = smoothstep(1050.0, 640.0, px.y) * smoothstep(380.0, 640.0, px.y);
  float head = ell(px, vec2(555.0, 360.0), vec2(190.0, 230.0));
  float hair = ell(px, vec2(555.0, 275.0), vec2(150.0, 90.0));

  vec2 d = vec2(0.0);
  d.y += body * breath * 3.2;
  d.x += shoulders * breath * (px.x - 520.0) * -0.0045;
  d += head * vec2(sin(t * 0.55) * 1.6 + look.x * 4.0, sin(t * 0.7 + 1.0) * 1.1 + look.y * 2.5);
  d += hair * vec2(sin(t * 1.9 + px.y * 0.05) * 0.9, cos(t * 1.6 + px.x * 0.04) * 0.6);

  vec2 suv = (px + d) / size;

  vec2 eyes[2];
  eyes[0] = vec2(517.0, 372.0);
  eyes[1] = vec2(595.0, 390.0);
  for (int i = 0; i < 2; i++) {
    vec2 c = eyes[i];
    vec2 r = vec2(27.0, 13.0);
    vec2 q = (px + d - c) / r;
    float inside = 1.0 - smoothstep(0.75, 1.0, length(q));
    float lid = smoothstep(-1.0, -1.0 + blink * 2.2, q.y);
    float cover = inside * (1.0 - lid) * step(0.01, blink);
    vec2 skin = (c + vec2(q.x * r.x, -r.y * 1.55)) / size;
    suv = mix(suv, skin, cover);
  }

  vec4 col = texture2D(img, suv);
  float glow = 0.5 + 0.5 * sin(t * 0.6);
  float warm = smoothstep(900.0, 0.0, distance(px, vec2(80.0 + glow * 60.0, 60.0)));
  col.rgb += vec3(0.05, 0.025, 0.0) * warm * (0.55 + glow * 0.45);
  col.rgb *= 0.97 + 0.03 * glow;
  gl_FragColor = col;
}`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
}

export function LivingPortrait({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = canvas.current
    if (!el || prefersReduced()) return
    const gl = el.getContext('webgl', { premultipliedAlpha: false, antialias: false })
    if (!gl) return
    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uT = gl.getUniformLocation(prog, 't')
    const uBlink = gl.getUniformLocation(prog, 'blink')
    const uLook = gl.getUniformLocation(prog, 'look')

    let raf = 0
    let visible = false
    let disposed = false
    const look = { x: 0, y: 0, tx: 0, ty: 0 }
    let nextBlink = 1.5
    let blinkStart = -1

    const img = new Image()
    img.decoding = 'async'
    img.src = SRC
    img.onload = () => {
      if (disposed) return
      const tex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      resize()
      setLive(true)
      if (visible) loop(performance.now())
    }

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      el.width = Math.max(1, Math.round(r.width * dpr))
      el.height = Math.max(1, Math.round(r.height * dpr))
      gl.viewport(0, 0, el.width, el.height)
    }

    const loop = (now: number) => {
      const t = now / 1000
      if (t > nextBlink && blinkStart < 0) blinkStart = t
      let b = 0
      if (blinkStart >= 0) {
        const k = (t - blinkStart) / 0.18
        b = k < 1 ? Math.sin(k * Math.PI) : 0
        if (k >= 1) {
          blinkStart = -1
          nextBlink = t + 2.5 + Math.random() * 3.5
        }
      }
      look.x += (look.tx - look.x) * 0.05
      look.y += (look.ty - look.y) * 0.05
      gl.uniform1f(uT, t)
      gl.uniform1f(uBlink, b)
      gl.uniform2f(uLook, look.x, look.y)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && img.complete) loop(performance.now())
    })
    io.observe(el)

    const onMove = (e: PointerEvent) => {
      look.tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1)) * -1
      look.ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1)) * -1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      <img
        src={SRC}
        alt=""
        width={W}
        height={H}
        decoding="async"
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${live ? 'opacity-0' : 'opacity-100'}`}
      />
      <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden="true" />
    </div>
  )
}
