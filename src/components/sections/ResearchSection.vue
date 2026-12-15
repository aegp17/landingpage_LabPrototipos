<script setup lang="ts">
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
    </div>
  </section>
</template>

<style scoped>
.lines {
  margin-top: 2.2rem;
}

article {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 5fr) minmax(0, 4fr);
  gap: 1rem clamp(1.5rem, 4vw, 3.5rem);
  padding-block: 1.9rem;
  border-top: 1px solid #d9c7b1;
}

h3 {
  font-family: var(--serif);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  line-height: 1.1;
}

h4 {
  font-size: 0.95rem;
  color: var(--accent);
}

li {
  margin-top: 0.45rem;
  line-height: 1.4;
}

@media (max-width: 860px) {
  article {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.8rem;
  }
}
</style>
