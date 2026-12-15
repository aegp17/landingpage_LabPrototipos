<script setup lang="ts">
import { contactTopic } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section id="alianzas" class="section partners">
    <div class="wrap grid">
      <div>
        <h2>{{ t.partners.title }}</h2>
        <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="contactTopic = 'partner'">
          {{ t.partners.cta }}
        </router-link>
      </div>
      <div class="ways">
        <article v-for="w in t.partners.ways" :key="w.title">
          <h3>{{ w.title }}</h3>
          <p>{{ w.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partners {
  background: var(--green);
  color: #e3e9da;
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2rem clamp(2rem, 6vw, 5rem);
}

h2,
h3 {
  color: var(--surface);
}

.btn {
  margin-top: 1.8rem;
  background: var(--surface);
  color: var(--green);
}

.btn:hover {
  background: var(--accent-soft);
}

article {
  padding-block: 1.4rem;
  border-top: 1px solid #6f8164;
  font-size: 1.1rem;
}

h3 {
  margin-bottom: 0.4rem;
  font-family: var(--serif);
  font-size: 1.5rem;
}

@media (max-width: 760px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
