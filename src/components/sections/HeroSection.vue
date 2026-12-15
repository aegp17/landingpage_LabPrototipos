<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { contactTopic } from '../../composables'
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
    <div class="wrap inner">
      <div ref="copy" class="copy">
        <p class="eyebrow">{{ t.hero.eyebrow }}</p>
        <h1>{{ t.hero.title }}</h1>
        <p class="lead">{{ t.hero.lead }}</p>
        <div class="actions">
          <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn service" @click="contactTopic = 'service'">
            {{ t.hero.service }}
          </router-link>
          <router-link :to="{ path: homePath(locale), hash: '#alianzas' }" class="btn partner" @click="contactTopic = 'partner'">
            {{ t.hero.partner }}
          </router-link>
        </div>
      </div>
      <div ref="stage" class="stage" aria-hidden="true"></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  min-height: clamp(40rem, calc(100svh - 4rem), 50rem);
  background: var(--accent);
  color: var(--surface);
}

.molecules {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.inner {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 2rem;
  padding-block: clamp(3rem, 9vh, 6rem) 2.5rem;
}

.copy {
  text-align: center;
}

.eyebrow {
  font-weight: 500;
  color: var(--mist);
}

h1 {
  margin-top: 0.9rem;
  font-weight: 650;
  font-size: clamp(2.6rem, 7vw, 5.2rem);
  letter-spacing: -0.035em;
  line-height: 1;
}

.lead {
  max-width: 40rem;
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

.stage {
  min-height: 13rem;
}
</style>
