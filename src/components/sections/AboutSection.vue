<script setup lang="ts">
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h2>{{ t.about.title }}</h2>
      <p class="first">{{ t.about.paragraphs[0] }}</p>
      <p class="second">{{ t.about.paragraphs[1] }}</p>
      <dl class="facts">
        <div v-for="f in t.about.facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>
      <router-link :to="{ path: homePath(locale), hash: '#proyectos' }" class="btn">{{ t.about.cta }}</router-link>
    </div>
  </section>
</template>

<style scoped>
.wrap {
  text-align: center;
}

.first {
  max-width: 44rem;
  margin: 1.6rem auto 0;
  font-size: clamp(1.25rem, 2.1vw, 1.55rem);
  font-weight: 500;
  line-height: 1.4;
  text-wrap: pretty;
}

.second {
  max-width: 44rem;
  margin: 1.1rem auto 0;
  color: var(--muted);
  text-wrap: pretty;
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  max-width: 60rem;
  margin: clamp(2.6rem, 6vw, 4.2rem) auto;
}

.facts div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}

dd {
  font-stretch: 106%;
  font-weight: 650;
  font-size: clamp(2.6rem, 7vw, 5rem);
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
}

dt {
  max-width: 15rem;
  margin: 0.7rem auto 0;
  color: var(--muted);
  line-height: 1.4;
  text-wrap: balance;
}

@media (max-width: 560px) {
  .facts {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
