const EVERY = 4000

export function startCarousel(root: HTMLElement): () => void {
  const track = root.querySelector<HTMLElement>('.track')!
  const [previous, toggle, next] = root.querySelectorAll<HTMLButtonElement>('.controls button')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const on = { signal: events.signal }
  let paused = calm.matches
  let busy = false
  let visible = false
  let timer = 0

  function move(direction: 1 | -1) {
    const end = track.scrollWidth - track.clientWidth
    const card = track.firstElementChild as HTMLElement
    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap)
    let left = Math.round(track.scrollLeft / step + direction) * step
    if (direction > 0 && track.scrollLeft > end - 4) left = 0
    if (direction < 0 && track.scrollLeft < 4) left = end
    track.scrollTo({ left })
  }

  function schedule() {
    window.clearInterval(timer)
    toggle.classList.toggle('paused', paused)
    toggle.setAttribute('aria-label', (paused ? toggle.dataset.play : toggle.dataset.pause) ?? '')
    if (paused || !visible) return
    timer = window.setInterval(() => {
      if (!busy && !document.hidden && !track.querySelector('details[open]')) move(1)
    }, EVERY)
  }

  const hold = (value: boolean) => () => {
    busy = value
    if (!value) schedule()
  }

  previous.addEventListener('click', () => { move(-1); schedule() }, on)
  next.addEventListener('click', () => { move(1); schedule() }, on)
  toggle.addEventListener('click', () => { paused = !paused; schedule() }, on)
  track.addEventListener('mouseenter', hold(true), on)
  track.addEventListener('mouseleave', hold(false), on)
  track.addEventListener('focusin', hold(true), on)
  track.addEventListener('focusout', hold(false), on)
  track.addEventListener('touchstart', hold(true), { ...on, passive: true })
  track.addEventListener('touchend', hold(false), on)
  track.addEventListener('touchcancel', hold(false), on)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }, { threshold: 0.3 })
  view.observe(track)
  schedule()

  return () => {
    window.clearInterval(timer)
    view.disconnect()
    events.abort()
  }
}
