<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { gallery } from '../../content/lab'
import { useI18n } from '../../i18n'

const { t } = useI18n()
const viewer = useTemplateRef<HTMLDialogElement>('viewer')
const current = ref(0)
const photo = computed(() => gallery[current.value])
let touchX = 0

function open(index: number) {
  current.value = index
  viewer.value?.showModal()
}

function move(step: number) {
  current.value = (current.value + step + gallery.length) % gallery.length
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') move(1)
  if (event.key === 'ArrowLeft') move(-1)
}

function onBackdrop(event: MouseEvent) {
  if (event.target === viewer.value) viewer.value?.close()
}

function onTouchEnd(event: TouchEvent) {
  const dx = event.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
}
</script>

<template>
  <section id="galeria" class="section">
    <div class="wrap">
      <h2>{{ t.gallery.title }}</h2>
      <p class="lead">{{ t.gallery.lead }}</p>
      <ul class="grid">
        <li v-for="(p, i) in gallery" :key="p.key">
          <button type="button" :aria-label="`${t.gallery.open}: ${t.gallery.photos[p.key]}`" @click="open(i)">
            <img :src="`/gallery/${p.key}.webp`" :alt="t.gallery.photos[p.key]" width="800" height="600" loading="lazy" decoding="async" />
          </button>
        </li>
      </ul>
    </div>
    <dialog
      ref="viewer"
      class="viewer"
      :aria-label="t.gallery.title"
      @keydown="onKey"
      @click="onBackdrop"
      @touchstart.passive="touchX = $event.touches[0].clientX"
      @touchend="onTouchEnd"
    >
      <figure>
        <img :src="`/gallery/${photo.key}${photo.full ? '-full' : ''}.webp`" :alt="t.gallery.photos[photo.key]" />
        <figcaption>
          <span>{{ t.gallery.photos[photo.key] }}</span>
          <span class="count">{{ current + 1 }} / {{ gallery.length }}</span>
        </figcaption>
      </figure>
      <button type="button" class="nav prev" :aria-label="t.gallery.previous" @click="move(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
      </button>
      <button type="button" class="nav next" :aria-label="t.gallery.next" @click="move(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
      </button>
      <button type="button" class="nav close" :aria-label="t.gallery.close" @click="viewer?.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" /></svg>
      </button>
    </dialog>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: clamp(9rem, 16vw, 13.5rem);
  gap: 0.75rem;
  margin-top: clamp(2rem, 4vw, 3rem);
  list-style: none;
}

li:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

li:last-child {
  grid-column: span 2;
}

li button {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--radius);
  background: var(--mist);
  cursor: zoom-in;
}

li img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

li button:hover img,
li button:focus-visible img {
  transform: scale(1.04);
}

.viewer {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  padding: 0;
  border: 0;
  background: rgb(6 16 44 / 0.95);
  color: var(--surface);
}

.viewer[open] {
  display: grid;
  place-items: center;
}

.viewer::backdrop {
  background: transparent;
}

figure {
  display: grid;
  justify-items: center;
  gap: 0.9rem;
  max-width: min(72rem, calc(100vw - 9rem));
}

figure img {
  max-width: 100%;
  max-height: calc(100dvh - 8.5rem);
  border-radius: 12px;
  object-fit: contain;
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem 1rem;
  color: var(--mist);
  text-align: center;
}

.count {
  color: var(--sky);
  font-variant-numeric: tabular-nums;
}

.nav {
  position: absolute;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.14);
  color: var(--surface);
  cursor: pointer;
}

.nav:hover {
  background: rgb(255 255 255 / 0.26);
}

.nav:focus-visible {
  outline-color: var(--surface);
}

.prev {
  top: 50%;
  left: 1.25rem;
  translate: 0 -50%;
}

.next {
  top: 50%;
  right: 1.25rem;
  translate: 0 -50%;
}

.close {
  top: 1rem;
  right: 1.25rem;
}

.nav svg {
  width: 1.5rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

:global(html:has(.viewer[open])) {
  overflow: hidden;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: clamp(7.5rem, 26vw, 12rem);
  }
}

@media (max-width: 700px) {
  figure {
    max-width: calc(100vw - 2rem);
  }

  figure img {
    max-height: calc(100dvh - 11rem);
  }

  .prev,
  .next {
    top: auto;
    bottom: 1.25rem;
    translate: none;
  }

  .prev {
    left: calc(50% - 3.5rem);
  }

  .next {
    right: calc(50% - 3.5rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  li img {
    transition: none;
  }
}
</style>
