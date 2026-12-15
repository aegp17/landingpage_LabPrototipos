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
        <span>{{ t.header.brand }}<small>UNET</small></span>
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
        <router-link :to="{ path: homePath(locale), hash: '#contacto' }" active-class="" exact-active-class="" class="btn" @click="open = false">
          {{ t.header.cta }}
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

.brand small {
  display: block;
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 500;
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

.nav a:not(.btn) {
  padding-block: 0.6rem;
}

.nav .btn {
  min-height: 2.75rem;
  padding: 0.5rem 1.1rem;
  font-size: inherit;
}

.nav a:not(.btn):hover {
  color: var(--accent);
}

.lang {
  color: var(--muted);
}

.toggle {
  display: none;
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid var(--field);
  border-radius: 12px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 1080px) {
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

  .nav a:not(.btn) {
    padding-block: 0.75rem;
    border-bottom: 1px solid var(--line);
  }

  .nav .btn {
    margin-top: 1rem;
  }

  .nav .lang {
    border-bottom: 0;
  }
}
</style>
