<script setup lang="ts">
import { projectSpans } from '../../content/lab'
import CtaBar from './CtaBar.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
const first = Math.min(...projectSpans.map((s) => s.from))
const years = Math.max(...projectSpans.map((s) => s.to)) + 1 - first

function bar(i: number) {
  const { from, to } = projectSpans[i]
  return { left: `${((from - first) / years) * 100}%`, width: `${((to + 1 - from) / years) * 100}%` }
}
</script>

<template>
  <section id="proyectos" class="section projects">
    <div class="wrap">
      <h2>{{ t.projects.title }}</h2>
      <p class="lead">{{ t.projects.lead }}</p>
      <div class="list">
        <article v-for="(item, i) in t.projects.items" :key="item.title">
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
          <div class="span">
            <p class="period">{{ item.period }}</p>
            <div class="track" aria-hidden="true"><span :style="bar(i)"></span></div>
          </div>
        </article>
      </div>
      <CtaBar :text="t.projects.cta.text" :action="t.projects.cta.action" topic="partner" />
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: var(--ice);
}

.list {
  max-width: 62rem;
  margin: clamp(2rem, 4vw, 3rem) auto 0;
}

article {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 1rem clamp(1.5rem, 5vw, 4.5rem);
  align-items: center;
  padding-block: 1.7rem;
  border-top: 1px solid #b9cff2;
}

h3 {
  margin-bottom: 0.45rem;
}

article p:not(.period) {
  color: var(--muted);
}

.period {
  font-stretch: 112%;
  font-size: 1.2rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.track {
  position: relative;
  height: 8px;
  margin-top: 0.5rem;
  border-radius: 6px;
  background: var(--mist);
}

.track span {
  position: absolute;
  inset-block: 0;
  border-radius: 6px;
  background: var(--accent);
}

@media (max-width: 760px) {
  article {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
