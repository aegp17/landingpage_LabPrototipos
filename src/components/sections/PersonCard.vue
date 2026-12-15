<script setup lang="ts">
import { computed } from 'vue'
import { orcidUrl, people, type PersonKey } from '../../content/lab'
import { useI18n } from '../../i18n'

const props = defineProps<{ person: PersonKey }>()

const { t } = useI18n()
const data = computed(() => people[props.person])
const bio = computed(() => {
  const text = copy.value.bio
  if (!text) return { first: t.value.team.pending, rest: '' }
  const end = text.indexOf('. ') + 1
  return { first: text.slice(0, end), rest: text.slice(end + 1) }
})
const copy = computed<{ role: string; bio?: string; tags?: string[] }>(() => t.value.team.people[props.person])
</script>

<template>
  <article>
    <img :src="data.photo" :alt="data.name" width="640" height="640" loading="lazy" />
    <div>
      <h3>{{ data.name }}</h3>
      <p class="role">{{ copy.role }}</p>
      <p class="bio">{{ bio.first }}</p>
      <details v-if="bio.rest">
        <summary class="link"><span class="more">{{ t.team.more }}</span><span class="less">{{ t.team.less }}</span></summary>
        <p class="bio">{{ bio.rest }}</p>
      </details>
      <ul v-if="copy.tags" class="tags">
        <li v-for="tag in copy.tags" :key="tag">{{ tag }}</li>
      </ul>
      <p v-if="data.orcid || data.linkedin" class="links">
        <a v-if="data.orcid" class="link" :href="orcidUrl(data.orcid)" :aria-label="`ORCID, ${data.name}`">ORCID</a>
        <a v-if="data.linkedin" class="link" :href="data.linkedin" :aria-label="`LinkedIn, ${data.name}`">LinkedIn</a>
      </p>
    </div>
  </article>
</template>

<style scoped>
article {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--ice);
}

img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center 25%;
}

article > div {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.4rem 1.5rem 1.6rem;
}

h3 {
  font-size: 1.35rem;
}

.role {
  margin-top: 0.25rem;
  color: var(--accent);
  font-weight: 600;
}

.bio {
  margin-top: 0.8rem;
  color: var(--muted);
  font-size: 0.98rem;
  line-height: 1.5;
}

summary {
  width: fit-content;
  margin-top: 0.5rem;
  font-size: 0.98rem;
  cursor: pointer;
  list-style: none;
}

summary::-webkit-details-marker,
.less,
[open] .more {
  display: none;
}

[open] .less {
  display: inline;
}

details .bio {
  margin-top: 0.5rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1.1rem;
}

.tags li {
  padding: 0.2rem 0.7rem;
  border-radius: 8px;
  background: var(--mist);
  font-size: 0.92rem;
}

.links {
  display: flex;
  gap: 1.2rem;
  margin-top: auto;
  padding-top: 1.1rem;
}
</style>
