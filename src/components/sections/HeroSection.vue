<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { prepareContact } from '../../composables'
import { useI18n } from '../../i18n'
import { startMolecules } from '../../lib/molecules'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const stage = useTemplateRef<HTMLElement>('stage')
const copy = useTemplateRef<HTMLElement>('copy')
let stop = () => {}

onMounted(() => {
  if (canvas.value && stage.value && copy.value) {
    stop = startMolecules(canvas.value, stage.value, [copy.value])
  }
})

onBeforeUnmount(() => stop())
</script>

<template>
  <section class="hero">
    <canvas ref="canvas" class="molecules" aria-hidden="true"></canvas>
    <div ref="stage" class="stage" aria-hidden="true"></div>
    <div class="wrap">
      <div ref="copy" class="copy">
        <h1>{{ t.hero.title }}</h1>
        <p class="lead">{{ t.hero.lead }}</p>
        <div class="actions">
          <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn service" @click="prepareContact('service')">
            {{ t.hero.service }}
          </router-link>
          <router-link :to="{ path: homePath(locale), hash: '#alianzas' }" class="btn partner" @click="prepareContact('partner')">
            {{ t.hero.partner }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  display: grid;
  align-items: center;
  min-height: clamp(30rem, 70svh, 38rem);
  padding-block: 4rem;
  background: var(--accent);
  color: var(--surface);
}

.molecules {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mask-image: radial-gradient(ellipse 34rem 14rem at center, rgba(0, 0, 0, 0.38) 62%, #000 100%);
}

.stage {
  position: absolute;
  inset: 1.5rem 1.25rem;
}

.copy {
  position: relative;
  max-width: 46rem;
  margin-inline: auto;
  text-align: center;
}

h1 {
  max-width: 24ch;
  margin-inline: auto;
  font-weight: 650;
  font-size: clamp(2.1rem, 4.6vw, 3.4rem);
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.lead {
  max-width: 41rem;
  margin-top: 1.2rem;
  color: #e6efff;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 2rem;
}

.service {
  background: var(--surface);
  color: var(--navy);
}

.service:hover {
  background: var(--mist);
}

.partner {
  box-shadow: inset 0 0 0 1.5px var(--surface);
}

.btn:focus-visible {
  outline-color: var(--surface);
}
</style>
