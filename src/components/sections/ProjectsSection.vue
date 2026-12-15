<script setup lang="ts">
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="proyectos" class="section projects">
    <div class="wrap">
      <h2>{{ t.projects.title }}</h2>
      <p class="lead">{{ t.projects.lead }}</p>
      <div class="list">
        <article v-for="item in t.projects.items" :key="item.title">
          <p class="period">{{ item.period }}</p>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: var(--ink);
  color: #e6dacb;
}

h2,
h3 {
  color: var(--surface);
}

.list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.4rem clamp(2rem, 5vw, 4.5rem);
  margin-top: 2.6rem;
}

article {
  padding-top: 1.2rem;
  border-top: 1px solid #5d5147;
}

.period {
  font-family: var(--serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--accent-soft);
}

h3 {
  margin: 0.4rem 0 0.6rem;
}

@media (max-width: 760px) {
  .list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
