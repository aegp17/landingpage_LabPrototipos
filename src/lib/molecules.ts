import { DOG_ASPECT, DOG_EYES, DOG_STROKES } from './dog'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  target: number
  delay: number
}

const DRIFT = 9000
const GATHER = 3600
const HOLD = 5500
const SCATTER = 3200
const CYCLE = DRIFT + GATHER + HOLD + SCATTER
const WORD = 'Ocho'
const WORD_LIFE = 3000

const targets: [number, number][] = []
const edges: [number, number][] = []

for (const { points, closed } of DOG_STROKES) {
  const first = targets.length
  for (const [x, y] of points) {
    if (targets.length > first) edges.push([targets.length - 1, targets.length])
    targets.push([x, y])
  }
  if (closed) edges.push([targets.length - 1, first])
}
const firstEye = targets.length
for (const [x, y] of DOG_EYES) targets.push([x, y])

const ease = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - (-2 * v + 2) ** 3 / 2)
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const between = (a: number, b: number) => a + Math.random() * (b - a)

function formation(time: number): number {
  const t = time % CYCLE
  if (t < DRIFT) return 0
  if (t < DRIFT + GATHER) return (t - DRIFT) / GATHER
  if (t < DRIFT + GATHER + HOLD) return 1
  return 1 - (t - DRIFT - GATHER - HOLD) / SCATTER
}

export function startMolecules(canvas: HTMLCanvasElement, stage: HTMLElement, avoid: HTMLElement[]): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let box = { x: 0, y: 0, size: 0 }
  let nodes: Node[] = []
  let frame = 0
  let last = 0
  let clock = 0
  let visible = true
  let nextWord = between(5000, 11000)
  let word: { x: number; y: number; vx: number; vy: number; born: number } | null = null

  function layout() {
    const area = canvas.getBoundingClientRect()
    const place = stage.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const before = { width, height }
    width = area.width
    height = area.height
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0)
    const size = Math.min(place.width, place.height / DOG_ASPECT)
    box = {
      x: place.left - area.left + (place.width - size) / 2,
      y: place.top - area.top + (place.height - size * DOG_ASPECT) / 2,
      size,
    }
    const count = targets.length + Math.round(Math.min(70, (width * height) / 16000))
    if (nodes.length !== count) {
      nodes = Array.from({ length: count }, (_, i) => ({
        x: between(0, width),
        y: between(0, height),
        vx: between(-9, 9),
        vy: between(-9, 9),
        r: between(1, 2.1),
        target: i < targets.length ? i : -1,
        delay: between(0, 0.32),
      }))
    } else if (before.width) {
      for (const n of nodes) {
        n.x *= width / before.width
        n.y *= height / before.height
      }
    }
  }

  function placeWord() {
    const area = canvas.getBoundingClientRect()
    const blocks = avoid.map((e) => e.getBoundingClientRect())
    for (let i = 0; i < 40; i++) {
      const x = between(width * 0.06, width * 0.92)
      const y = between(height * 0.08, height * 0.94)
      const free = blocks.every((b) => x < b.left - area.left - 50 || x > b.right - area.left + 20 || y < b.top - area.top - 16 || y > b.bottom - area.top + 26)
      if (free) return { x, y, vx: between(-7, 7), vy: between(-9, -3), born: clock }
    }
    return null
  }

  function draw(step: number) {
    const seconds = step / 1000
    const phase = still.matches ? 1 : formation(clock)
    const pos = nodes.map((n) => {
      n.x += n.vx * seconds
      n.y += n.vy * seconds
      if (n.x < -10) n.x = width + 10
      if (n.x > width + 10) n.x = -10
      if (n.y < -10) n.y = height + 10
      if (n.y > height + 10) n.y = -10
      if (n.target < 0 || phase === 0) return { x: n.x, y: n.y, f: 0 }
      const f = ease(clamp((phase - n.delay) / (1 - 0.32)))
      const [tx, ty] = targets[n.target]
      const sway = still.matches ? 0 : 1.6
      const gx = box.x + tx * box.size + Math.sin(clock / 900 + n.target) * sway
      const gy = box.y + ty * box.size + Math.cos(clock / 1100 + n.target * 1.7) * sway
      return { x: n.x + (gx - n.x) * f, y: n.y + (gy - n.y) * f, f }
    })

    const soft = Math.min(1, Math.max(0.5, box.size / 760))
    ctx!.clearRect(0, 0, width, height)
    ctx!.lineWidth = 1
    const reach = Math.min(120, width * 0.2)
    for (let i = 0; i < pos.length; i++) {
      for (let j = i + 1; j < pos.length; j++) {
        const loose = 1 - Math.max(pos[i].f, pos[j].f)
        if (loose <= 0.02) continue
        const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y)
        if (d > reach) continue
        ctx!.strokeStyle = `rgba(255,255,255,${(1 - d / reach) * 0.15 * loose})`
        ctx!.beginPath()
        ctx!.moveTo(pos[i].x, pos[i].y)
        ctx!.lineTo(pos[j].x, pos[j].y)
        ctx!.stroke()
      }
    }
    for (const [a, b] of edges) {
      const f = Math.min(pos[a].f, pos[b].f)
      if (f < 0.5) continue
      ctx!.strokeStyle = `rgba(255,255,255,${(f - 0.5) * 0.5 * soft})`
      ctx!.beginPath()
      ctx!.moveTo(pos[a].x, pos[a].y)
      ctx!.lineTo(pos[b].x, pos[b].y)
      ctx!.stroke()
    }
    pos.forEach((p, i) => {
      const eye = nodes[i].target >= firstEye
      ctx!.fillStyle = `rgba(255,255,255,${0.3 + p.f * (0.36 * soft - 0.3)})`
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, nodes[i].r + (eye ? p.f * 2 : 0), 0, Math.PI * 2)
      ctx!.fill()
    })

    if (still.matches) return
    if (!word && clock > nextWord) {
      word = placeWord()
      nextWord = clock + WORD_LIFE + between(9000, 22000)
    }
    if (word) {
      const age = clock - word.born
      if (age > WORD_LIFE) {
        word = null
      } else {
        const alpha = 0.32 * clamp(age / 700) * clamp((WORD_LIFE - age) / 900)
        ctx!.fillStyle = `rgba(255,255,255,${alpha})`
        ctx!.font = '500 11px Archivo, sans-serif'
        ctx!.fillText(WORD, word.x + (word.vx * age) / 1000 + Math.sin(age / 500) * 2, word.y + (word.vy * age) / 1000)
      }
    }
  }

  function tick(now: number) {
    const step = Math.min(50, now - last)
    last = now
    clock += step
    draw(step)
    frame = requestAnimationFrame(tick)
  }

  function run() {
    cancelAnimationFrame(frame)
    if (still.matches) draw(0)
    else if (visible) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  const resize = new ResizeObserver(() => {
    layout()
    if (still.matches) draw(0)
  })
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  })
  layout()
  resize.observe(canvas)
  view.observe(canvas)
  still.addEventListener('change', run)
  run()

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    view.disconnect()
    still.removeEventListener('change', run)
  }
}
