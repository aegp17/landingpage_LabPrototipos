<script setup lang="ts">
import { computed } from 'vue'
import { orcidUrl, people, type PersonKey } from '../../content/lab'
import { useI18n } from '../../i18n'

const props = defineProps<{ person: PersonKey; wide?: boolean }>()

const { t } = useI18n()
const data = computed(() => people[props.person])
const copy = computed<{ role: string; bio?: string; tags?: string[] }>(() => t.value.team.people[props.person])
</script>

<template>
  <article :class="{ wide }">
    <img :src="data.photo" :alt="data.name" width="640" height="640" loading="lazy" />
    <div>
      <h3>{{ data.name }}</h3>
      <p class="role">{{ copy.role }}</p>
      <p v-if="copy.bio" class="bio">{{ copy.bio }}</p>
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
img {
  width: 100%;
  height: auto;
  border-radius: 18px;
}

h3 {
  margin-top: 1rem;
  font-family: var(--serif);
  font-size: 1.4rem;
  line-height: 1.15;
}

.role {
  margin-top: 0.2rem;
  color: var(--accent);
  font-weight: 600;
}

.bio {
  max-width: 44rem;
  margin-top: 0.8rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.tags li {
  padding: 0.2rem 0.75rem;
  border-radius: 999px;
  background: #f5e1c9;
  font-size: 0.92rem;
}

.links {
  display: flex;
  gap: 1.2rem;
  margin-top: 0.8rem;
}

.wide {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 0 clamp(1.5rem, 4vw, 3.5rem);
  align-items: center;
}

.wide h3 {
  margin-top: 0;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
}

@media (max-width: 640px) {
  article:not(.wide) {
    display: grid;
    grid-template-columns: 7rem minmax(0, 1fr);
    gap: 1.1rem;
    align-items: center;
  }

  article:not(.wide) h3 {
    margin-top: 0;
  }

  article:not(.wide) .links {
    margin-top: 0.4rem;
  }

  .wide {
    grid-template-columns: minmax(0, 1fr);
  }

  .wide img {
    max-width: 16rem;
  }

  .wide h3 {
    margin-top: 1rem;
  }
}
</style>
