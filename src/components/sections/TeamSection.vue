<script setup lang="ts">
import PersonCard from './PersonCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="equipo" class="section team">
    <div class="wrap">
      <h2>{{ t.team.title }}</h2>
      <div class="people">
        <PersonCard person="jesus" wide />
        <PersonCard person="franklyn" />
        <PersonCard person="marcel" />
        <PersonCard person="grecia" />
        <PersonCard person="angel" wide />
      </div>
    </div>
  </section>
</template>

<style scoped>
.team {
  background: var(--surface);
}

.people {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(2rem, 4vw, 3.5rem) clamp(1.2rem, 3vw, 2.4rem);
  margin-top: 2.2rem;
}

@media (max-width: 640px) {
  .people {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
