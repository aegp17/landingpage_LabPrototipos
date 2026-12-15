<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import CtaBar from './CtaBar.vue'
import PersonCard from './PersonCard.vue'
import type { PersonKey } from '../../content/lab'
import { useI18n } from '../../i18n'
import { startCarousel } from '../../lib/carousel'

const { t } = useI18n()
const order: PersonKey[] = ['jesus', 'franklyn', 'marcel', 'grecia', 'angel']
const carousel = useTemplateRef<HTMLElement>('carousel')
let stop = () => {}

onMounted(() => {
  if (carousel.value) stop = startCarousel(carousel.value)
})

onBeforeUnmount(() => stop())
</script>

<template>
  <section id="equipo" class="section">
    <div class="wrap">
      <h2>{{ t.team.title }}</h2>
      <div ref="carousel" class="carousel">
        <div class="track" role="region" :aria-label="t.team.title" tabindex="0">
          <PersonCard v-for="person in order" :key="person" :person="person" class="card" />
        </div>
        <div class="controls">
          <button type="button" :aria-label="t.team.previous">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
          </button>
          <button type="button" class="toggle" :aria-label="t.team.pause" :data-pause="t.team.pause" :data-play="t.team.play">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path class="bars" d="M9 6.5v11M15 6.5v11" /><path class="play" d="M9 6.5 17 12l-8 5.5Z" /></svg>
          </button>
          <button type="button" :aria-label="t.team.next">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
          </button>
        </div>
      </div>
      <CtaBar :text="t.team.cta.text" :action="t.team.cta.action" topic="service" />
    </div>
  </section>
</template>

<style scoped>
.track {
  --shown: 3;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - (var(--shown) - 1) * 1rem) / var(--shown));
  grid-template-rows: repeat(4, auto) 1fr;
  column-gap: 1rem;
  margin-top: clamp(2rem, 4vw, 3rem);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  border-radius: var(--radius);
}

.track::-webkit-scrollbar {
  display: none;
}

.card {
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

button:hover {
  background: var(--sky);
}

svg {
  width: 1.5rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.play,
.paused .bars {
  display: none;
}

.paused .play {
  display: block;
}

@media (max-width: 1000px) {
  .track {
    --shown: 2;
  }
}

@media (max-width: 640px) {
  .track {
    --shown: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    scroll-behavior: auto;
  }
}
</style>
