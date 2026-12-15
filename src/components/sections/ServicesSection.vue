<script setup lang="ts">
import { contactTopic } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section id="servicios" class="section services">
    <div class="wrap">
      <div class="top">
        <div>
          <h2>{{ t.services.title }}</h2>
          <p class="lead">{{ t.services.lead }}</p>
        </div>
        <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="contactTopic = 'service'">
          {{ t.services.cta }}
        </router-link>
      </div>
      <div class="groups">
        <article v-for="g in t.services.groups" :key="g.title">
          <h3>{{ g.title }}</h3>
          <p>{{ g.kind }}</p>
          <ul>
            <li v-for="item in g.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  background: #f3d3b0;
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
}

.groups {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2.4rem;
}

article {
  padding: 1.5rem 1.4rem 1.7rem;
  border-radius: 16px;
  background: var(--surface);
}

h3 {
  font-family: var(--serif);
  font-size: 1.5rem;
  line-height: 1.15;
}

article > p {
  color: var(--accent);
  font-weight: 600;
}

li {
  padding-block: 0.6rem;
  border-top: 1px solid var(--line);
  line-height: 1.4;
}

ul {
  margin-top: 1rem;
}

@media (max-width: 1000px) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .groups {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
