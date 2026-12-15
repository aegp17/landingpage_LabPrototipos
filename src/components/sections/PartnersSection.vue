<script setup lang="ts">
import { prepareContact } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section id="alianzas" class="section partners">
    <div class="wrap">
      <h2>{{ t.partners.title }}</h2>
      <div class="ways">
        <article v-for="w in t.partners.ways" :key="w.title">
          <h3>{{ w.title }}</h3>
          <p>{{ w.text }}</p>
          <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="prepareContact('partner')">
            {{ w.action }}
          </router-link>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ways {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  max-width: 62rem;
  margin: clamp(2rem, 4vw, 3rem) auto 0;
}

article {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(1.8rem, 4vw, 2.8rem);
  border-radius: var(--radius);
  background: var(--mist);
  text-align: center;
}

h3 {
  font-size: 1.5rem;
}

article p {
  max-width: 26rem;
  margin: 0.8rem 0 1.6rem;
}

.btn {
  margin-top: auto;
}

@media (max-width: 700px) {
  .ways {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
