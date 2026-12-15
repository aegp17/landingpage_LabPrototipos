<script setup lang="ts">
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section class="section about">
    <div class="wrap grid">
      <h2>{{ t.about.title }}</h2>
      <div class="text">
        <p v-for="p in t.about.paragraphs" :key="p">{{ p }}</p>
      </div>
      <dl class="facts">
        <div v-for="f in t.about.facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.about {
  border-top: 1px solid var(--line);
  background: var(--surface);
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 1.5rem clamp(2rem, 6vw, 5rem);
}

.text {
  display: grid;
  gap: 1rem;
  font-size: 1.12rem;
}

.facts {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
  padding-top: 1.8rem;
  border-top: 1px solid var(--line);
}

.facts div {
  display: flex;
  flex-direction: column-reverse;
}

dd {
  font-family: var(--serif);
  font-weight: 600;
  font-size: clamp(2.6rem, 6vw, 4.4rem);
  line-height: 1;
  color: var(--accent);
}

dt {
  margin-top: 0.4rem;
  color: var(--muted);
}

@media (max-width: 760px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .facts {
    gap: 1rem;
  }

  dt {
    font-size: 0.92rem;
    line-height: 1.35;
  }
}
</style>
