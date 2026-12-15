<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import CtaBar from './CtaBar.vue'
import PersonCard from './PersonCard.vue'
import type { PersonKey } from '../../content/lab'
import { useI18n } from '../../i18n'

const { t } = useI18n()
const order: PersonKey[] = ['jesus', 'franklyn', 'marcel', 'grecia', 'angel']
const track = useTemplateRef<HTMLElement>('track')
const atStart = ref(true)
const atEnd = ref(false)
let observer: ResizeObserver | undefined

function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 4
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 4
}

function move(direction: 1 | -1) {
  const el = track.value
  const card = el?.firstElementChild as HTMLElement | null
  if (!el || !card) return
  const gap = parseFloat(getComputedStyle(el).columnGap)
  el.scrollBy({ left: direction * (card.offsetWidth + gap) })
}

onMounted(() => {
  if (!track.value) return
  observer = new ResizeObserver(update)
  observer.observe(track.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="equipo" class="section">
    <div class="wrap">
      <h2>{{ t.team.title }}</h2>
      <div ref="track" class="track" role="region" :aria-label="t.team.title" tabindex="0" @scroll.passive="update">
        <PersonCard v-for="person in order" :key="person" :person="person" class="card" />
      </div>
      <div class="controls">
        <button type="button" :aria-label="t.team.previous" :disabled="atStart" @click="move(-1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
        </button>
        <button type="button" :aria-label="t.team.next" :disabled="atEnd" @click="move(1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
        </button>
      </div>
      <CtaBar :text="t.team.cta.text" :action="t.team.cta.action" topic="service" />
    </div>
  </section>
</template>

<style scoped>
.section {
  overflow-x: clip;
}

.track {
  display: flex;
  gap: 1rem;
  margin: clamp(2rem, 4vw, 3rem) calc(50% - 50vw) 0;
  padding-inline: max(1.25rem, calc(50vw - 35.75rem));
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: max(1.25rem, calc(50vw - 35.75rem));
  scroll-behavior: smooth;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

.card {
  flex: 0 0 min(26rem, 84vw);
  scroll-snap-align: start;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 0.7rem;
  margin-top: 1.6rem;
}

button {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: var(--mist);
  color: var(--navy);
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: var(--sky);
}

button:disabled {
  opacity: 0.4;
  cursor: default;
}

svg {
  width: 1.5rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (prefers-reduced-motion: reduce) {
  .track {
    scroll-behavior: auto;
  }
}
</style>
