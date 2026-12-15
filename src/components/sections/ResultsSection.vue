<script setup lang="ts">
import DevelopmentArt from '../illustrations/DevelopmentArt.vue'
import { developments, doiUrl, publications } from '../../content/lab'
import CtaBar from './CtaBar.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <section class="section results">
    <div class="wrap">
      <h2>{{ t.results.title }}</h2>
      <div class="works">
        <article v-for="d in developments" :key="d.key">
          <DevelopmentArt :name="d.key" class="art" />
          <h3>{{ t.results.developments[d.key].title }}</h3>
          <p>{{ t.results.developments[d.key].text }}</p>
          <a class="link" :href="doiUrl(d.doi)" :aria-label="`${t.results.paper}: ${t.results.developments[d.key].title}`" target="_blank" rel="noopener">
            {{ t.results.paper }} ({{ d.year }})
          </a>
        </article>
      </div>
      <CtaBar :text="t.results.cta.text" :action="t.results.cta.action" topic="service" />

      <h3 class="sub">{{ t.results.publicationsTitle }}</h3>
      <ul class="papers">
        <li v-for="p in publications" :key="p.url">
          <span class="year">{{ p.year }}</span>
          <div>
            <a :href="p.url" :lang="p.lang" target="_blank" rel="noopener">{{ p.title }}</a>
            <p>{{ p.authors }}. <cite>{{ p.venue }}</cite></p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.works {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 1rem;
  margin-top: clamp(2rem, 4vw, 3rem);
}

article {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.art {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
}

article h3 {
  margin-top: 1.1rem;
}

article p {
  margin: 0.4rem 0 0.8rem;
  line-height: 1.5;
  color: var(--muted);
}

article .link {
  margin-top: auto;
}

.sub {
  margin-top: clamp(3.5rem, 8vw, 6rem);
  text-align: center;
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.025em;
}

.papers {
  max-width: 58rem;
  margin: 1.8rem auto 0;
  border-bottom: 1px solid var(--line);
}

.papers li {
  display: grid;
  grid-template-columns: 6rem minmax(0, 1fr);
  padding-block: 1.15rem;
  border-top: 1px solid var(--line);
}

.year {
  font-stretch: 112%;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--accent);
}

.papers a {
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.35;
}

.papers a:hover {
  color: var(--accent);
}

.papers p {
  margin-top: 0.2rem;
  color: var(--muted);
}

@media (max-width: 1000px) {
  .works {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .works {
    grid-template-columns: minmax(0, 1fr);
  }

  .papers li {
    grid-template-columns: 3.8rem minmax(0, 1fr);
  }
}
</style>
