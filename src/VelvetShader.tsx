import { useEffect, useRef } from 'react'

/**
 * VelvetShader — original WebGL ambient shader.
 *
 * Domain-warped FBM "silk smoke" in the velvet palette. One fullscreen
 * triangle, no dependencies. Pauses itself when scrolled off screen and
 * renders a single static frame under prefers-reduced-motion.
 */

type Tone = 'ember' | 'rose' | 'gold'

const TONES: Record<Tone, { a: [number, number, number]; b: [number, number, number] }> = {
  ember: { a: [0.36, 0.13, 0.1], b: [0.95, 0.58, 0.47] },
  rose: { a: [0.3, 0.09, 0.16], b: [0.96, 0.45, 0.58] },
  gold: { a: [0.33, 0.21, 0.09], b: [0.94, 0.75, 0.47] },
}

const VERT = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_speed;
uniform float u_intensity;
uniform vec3 u_toneA;
uniform vec3 u_toneB;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++){
    v += a * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time * u_speed;

  // two-pass domain warp — the "silk" fold
  vec2 q = vec2(
    fbm(p * 1.4 + vec2(0.0, t * 0.35)),
    fbm(p * 1.4 + vec2(5.2, 1.3) - t * 0.22)
  );
  vec2 r = vec2(
    fbm(p * 1.6 + 1.8 * q + vec2(1.7, 9.2) + t * 0.18),
    fbm(p * 1.6 + 1.8 * q + vec2(8.3, 2.8) - t * 0.14)
  );
  float f = fbm(p * 1.7 + 2.2 * r);

  vec3 col = mix(vec3(0.055, 0.047, 0.047), u_toneA, smoothstep(0.15, 0.9, f));
  col = mix(col, u_toneB, smoothstep(0.55, 1.0, length(r)) * 0.85);

  // slow drifting highlight
  float glow = smoothstep(0.62, 0.98, fbm(p * 2.2 + r + vec2(t * 0.1, -t * 0.07)));
  col += u_toneB * glow * 0.35;

  // vignette + fine grain
  col *= 1.0 - 0.38 * length(uv - 0.5);
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.028;

  gl_FragColor = vec4(col * u_intensity, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('VelvetShader compile error:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function VelvetShader({
  className,
  tone = 'ember',
  speed = 0.5,
  intensity = 1,
}: {
  className?: string
  tone?: Tone
  speed?: number
  intensity?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('VelvetShader link error:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, 'u_res')
    const uTime = gl.getUniformLocation(program, 'u_time')
    const uSpeed = gl.getUniformLocation(program, 'u_speed')
    const uIntensity = gl.getUniformLocation(program, 'u_intensity')
    const uToneA = gl.getUniformLocation(program, 'u_toneA')
    const uToneB = gl.getUniformLocation(program, 'u_toneB')

    const preset = TONES[tone]
    gl.uniform1f(uSpeed, speed)
    gl.uniform1f(uIntensity, intensity)
    gl.uniform3f(uToneA, preset.a[0], preset.a[1], preset.a[2])
    gl.uniform3f(uToneB, preset.b[0], preset.b[1], preset.b[2])

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let raf = 0
    let inView = true
    let needsFrame = true

    const draw = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uTime, reduced ? 14 : (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      needsFrame = false
    }

    const frame = (now: number) => {
      if (!inView) { raf = 0; return }
      draw(now)
      raf = requestAnimationFrame(frame)
    }

    const kick = () => {
      if (reduced) { if (needsFrame) draw(performance.now()); return }
      if (inView && !raf) raf = requestAnimationFrame(frame)
    }

    draw(performance.now())

    let io: IntersectionObserver | null = null
    if (!reduced && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        entries => {
          inView = entries.some(e => e.isIntersecting)
          if (inView) kick()
          else if (raf) { cancelAnimationFrame(raf); raf = 0 }
        },
        { threshold: 0.01 },
      )
      io.observe(canvas)
    } else if (!reduced) {
      kick()
    }

    const onResize = () => { needsFrame = true; kick() }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
      if (io) io.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [tone, speed, intensity])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
