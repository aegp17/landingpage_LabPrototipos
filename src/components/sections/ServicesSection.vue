<script setup lang="ts">
import { prepareContact } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section id="servicios" class="section services">
    <div class="wrap">
      <h2>{{ t.services.title }}</h2>
      <p class="lead">{{ t.services.lead }}</p>
      <div class="groups">
        <article v-for="g in t.services.groups" :key="g.title">
          <h3>{{ g.title }}</h3>
          <p>{{ g.kind }}</p>
          <ul>
            <li v-for="item in g.items" :key="item">{{ item }}</li>
          </ul>
        </article>
        <div class="ask">
          <h3>{{ t.services.cta.title }}</h3>
          <p>{{ t.services.cta.text }}</p>
          <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="prepareContact('service')">
            {{ t.services.cta.action }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  background: var(--navy);
  color: var(--surface);
}

.lead {
  color: var(--mist);
}

.groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 1rem;
  margin-top: clamp(2.4rem, 5vw, 3.6rem);
}

article,
.ask {
  display: flex;
  flex-direction: column;
  padding: 1.7rem 1.8rem 1.9rem;
  border-radius: var(--radius);
  background: #12296a;
}

h3 {
  font-size: 1.45rem;
}

article > p {
  margin-top: 0.2rem;
  color: var(--sky);
}

ul {
  margin-top: 1rem;
}

li {
  padding-block: 0.28rem;
  line-height: 1.4;
}

.ask {
  background: var(--accent);
}

.ask p {
  margin: 0.7rem 0 1.4rem;
}

.btn {
  align-self: flex-start;
  margin-top: auto;
  background: var(--surface);
  color: var(--navy);
}

.btn:hover {
  background: var(--mist);
}

.btn:focus-visible {
  outline-color: var(--surface);
}

@media (max-width: 1000px) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .groups {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: auto;
  }
}
</style>
