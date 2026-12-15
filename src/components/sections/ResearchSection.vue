<script setup lang="ts">
import CtaBar from './CtaBar.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="investigacion" class="section">
    <div class="wrap">
      <h2>{{ t.research.title }}</h2>
      <div class="lines">
        <article v-for="line in t.research.lines" :key="line.title">
          <h3>{{ line.title }}</h3>
          <p>{{ line.text }}</p>
          <div>
            <h4>{{ t.research.related }}</h4>
            <ul>
              <li v-for="item in line.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>
      <CtaBar :text="t.research.cta.text" :action="t.research.cta.action" topic="service" />
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-top: 0;
}

.lines {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: clamp(2rem, 4vw, 3rem);
}

article {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: clamp(1.5rem, 3vw, 2.2rem);
  border-radius: var(--radius);
  background: var(--ice);
}

article > p {
  color: var(--muted);
}

article > div {
  margin-top: auto;
  padding-top: 0.6rem;
}

h3 {
  font-size: 1.5rem;
}

h4 {
  margin-bottom: 0.4rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--accent);
}

li {
  padding-block: 0.3rem;
  line-height: 1.4;
}

@media (max-width: 760px) {
  .lines {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
