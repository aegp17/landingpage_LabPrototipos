<script setup lang="ts">
import { CONTACT_EMAIL } from '../../content/lab'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="unete" class="section">
    <div class="wrap">
      <h2>{{ t.join.title }}</h2>
      <p class="lead">{{ t.join.lead }}</p>
      <div class="openings">
        <article v-for="o in t.join.openings" :key="o.title">
          <h3>{{ o.title }}</h3>
          <dl>
            <dt>{{ t.join.labels.who }}</dt>
            <dd>{{ o.who }}</dd>
            <dt>{{ t.join.labels.when }}</dt>
            <dd>{{ o.when }}</dd>
            <dt>{{ t.join.labels.how }}</dt>
            <dd>{{ o.how }}</dd>
          </dl>
        </article>
      </div>
      <p class="send">
        {{ t.join.send }} <a class="link" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>. {{ t.join.other }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.openings {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem clamp(1.2rem, 3vw, 2.4rem);
  margin-top: 2.2rem;
}

article {
  padding-top: 1.2rem;
  border-top: 3px solid var(--sage);
}

h3 {
  font-family: var(--serif);
  font-size: 1.5rem;
}

dt {
  margin-top: 0.9rem;
  font-weight: 600;
}

dd {
  line-height: 1.45;
}

.send {
  max-width: 46rem;
  margin-top: 2.4rem;
  font-size: 1.1rem;
}

@media (max-width: 860px) {
  .openings {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
