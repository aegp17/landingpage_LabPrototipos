<script setup lang="ts">
import DevelopmentArt from '../illustrations/DevelopmentArt.vue'
import { developments, doiUrl, publications } from '../../content/lab'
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
          <a class="link" :href="doiUrl(d.doi)" :aria-label="`${t.results.paper}: ${t.results.developments[d.key].title}`">
            {{ t.results.paper }} ({{ d.year }})
          </a>
        </article>
      </div>

      <h3 class="sub">{{ t.results.publicationsTitle }}</h3>
      <ul class="papers">
        <li v-for="p in publications" :key="p.doi">
          <span class="year">{{ p.year }}</span>
          <div>
            <a :href="doiUrl(p.doi)" lang="en">{{ p.title }}</a>
            <p>{{ p.authors }}. <cite>{{ p.venue }}</cite></p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.results {
  background: var(--surface);
}

.works {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 1.4rem;
  margin-top: 2.2rem;
}

article {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.art {
  width: 100%;
  height: auto;
  border-radius: 16px;
}

article h3 {
  margin-top: 1rem;
}

article p {
  margin: 0.35rem 0 0.7rem;
  line-height: 1.5;
}

article .link {
  margin-top: auto;
}

.sub {
  margin-top: 3.6rem;
  font-family: var(--serif);
  font-size: 1.6rem;
}

.papers {
  margin-top: 1rem;
}

.papers li {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  padding-block: 1.1rem;
  border-top: 1px solid var(--line);
}

.year {
  font-family: var(--serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--accent);
}

.papers a {
  font-weight: 600;
}

.papers a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.papers p {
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
    grid-template-columns: 3.6rem minmax(0, 1fr);
  }
}
</style>
