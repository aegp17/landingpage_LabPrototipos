<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LabLogo from '../brand/LabLogo.vue'
import { useI18n } from '../../i18n'
import { altLocale, homePath } from '../../seo/site'

const { locale, t } = useI18n()
const route = useRoute()
const open = ref(false)
const other = computed(() => altLocale(locale.value))

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header class="header" @keydown.esc="open = false">
    <div class="wrap bar">
      <router-link :to="homePath(locale)" class="brand">
        <LabLogo class="logo" />
        <span>{{ t.header.brand }}</span>
      </router-link>
      <button type="button" class="toggle" :aria-expanded="open" aria-controls="site-nav" @click="open = !open">
        {{ t.header.menu }}
      </button>
      <nav id="site-nav" :class="['nav', { open }]" :aria-label="t.header.nav">
        <router-link
          v-for="(label, id) in t.header.links"
          :key="id"
          :to="{ path: homePath(locale), hash: `#${id}` }"
          active-class=""
          exact-active-class=""
          @click="open = false"
        >
          {{ label }}
        </router-link>
        <router-link :to="homePath(other)" :hreflang="other" :aria-label="t.header.switchLabel" class="lang">
          {{ t.header.switchTo }}
        </router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 4rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-weight: 600;
  line-height: 1.15;
}

.logo {
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
}

.nav {
  display: flex;
  align-items: center;
  gap: clamp(0.9rem, 1.8vw, 1.6rem);
  font-size: 0.95rem;
  font-weight: 500;
}

.nav a {
  padding-block: 0.6rem;
}

.nav a:hover {
  color: var(--accent);
}

.lang {
  padding-left: clamp(0.9rem, 1.8vw, 1.6rem);
  border-left: 1px solid var(--line);
  color: var(--muted);
}

.toggle {
  display: none;
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid var(--field);
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 1000px) {
  .toggle {
    display: block;
  }

  .nav {
    display: none;
    position: absolute;
    inset: 100% 0 auto;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 0.5rem 1.25rem 1rem;
    border-bottom: 1px solid var(--line);
    background: var(--surface);
    font-size: 1.05rem;
  }

  .nav.open {
    display: flex;
  }

  .nav a {
    padding-block: 0.75rem;
    border-bottom: 1px solid var(--line);
  }

  .lang {
    padding-left: 0;
    border-left: 0;
    border-bottom: 0 !important;
  }
}
</style>
