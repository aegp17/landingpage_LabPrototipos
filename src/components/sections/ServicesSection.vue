<script setup lang="ts">
import { contactTopic } from '../../composables'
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
      </div>
      <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="contactTopic = 'service'">
        {{ t.services.cta }}
      </router-link>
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

.btn {
  display: flex;
  width: fit-content;
  margin: clamp(2.4rem, 5vw, 3.6rem) auto 0;
  background: var(--surface);
  color: var(--navy);
}

.btn:hover {
  background: var(--mist);
}

.btn:focus-visible {
  outline-color: var(--surface);
}

.groups {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0 clamp(1.2rem, 2.4vw, 2rem);
  margin-top: clamp(2.4rem, 5vw, 3.6rem);
}

article {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  margin-bottom: 1rem;
}

h3 {
  align-self: end;
  font-size: 1.3rem;
}

article > p {
  margin-top: 0.2rem;
  color: var(--sky);
}

ul {
  margin-top: 1.2rem;
}

li {
  padding-block: 0.7rem;
  border-top: 1px solid #33497f;
  line-height: 1.4;
}

@media (max-width: 1000px) {
  .groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  article {
    margin-bottom: 2.4rem;
  }
}

@media (max-width: 560px) {
  .groups {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
