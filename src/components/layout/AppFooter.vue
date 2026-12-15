<script setup lang="ts">
import { computed } from 'vue'
import LabLogo from '../brand/LabLogo.vue'
import { LICENSE_URL, UNIVERSITY_URL, UPDATED } from '../../content/lab'
import { useI18n } from '../../i18n'

const { locale, t } = useI18n()
const updated = computed(() =>
  new Intl.DateTimeFormat(locale.value, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(UPDATED)),
)
</script>

<template>
  <footer class="footer">
    <div class="wrap inner">
      <LabLogo class="logo" />
      <div>
        <p class="name">{{ t.header.brand }}</p>
        <p><a :href="UNIVERSITY_URL" target="_blank" rel="noopener">{{ t.footer.university }}</a> · {{ t.footer.place }}</p>
        <p>{{ t.footer.funding }}</p>
      </div>
      <div class="meta">
        <p>{{ t.footer.license }} <a :href="LICENSE_URL" target="_blank" rel="license noopener">CC BY 4.0</a></p>
        <p>{{ t.footer.updated }} {{ updated }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: 2.5rem;
  background: var(--navy);
  color: var(--mist);
  font-size: 0.95rem;
}

.inner {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 1rem 1.25rem;
  align-items: start;
}

.logo {
  width: 7rem;
  height: auto;
  padding: 0.6rem;
  border-radius: 12px;
  background: var(--surface);
}

.name {
  color: var(--surface);
  font-weight: 600;
}

.meta {
  text-align: right;
}

a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

a:hover {
  color: var(--surface);
}

@media (max-width: 760px) {
  .inner {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .logo {
    width: 5.25rem;
    padding: 0.45rem;
  }

  .meta {
    grid-column: 2;
    text-align: left;
  }
}
</style>
