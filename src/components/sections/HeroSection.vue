<script setup lang="ts">
import WorkbenchScene from '../scene/WorkbenchScene.vue'
import { contactTopic } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="wrap inner">
      <div class="copy">
        <p class="eyebrow">{{ t.hero.eyebrow }}</p>
        <h1>{{ t.hero.title }}</h1>
        <p class="lead">{{ t.hero.lead }}</p>
        <div class="doors">
          <router-link :to="{ path: homePath(locale), hash: '#servicios' }" class="door service" @click="contactTopic = 'service'">
            <strong>{{ t.hero.doors.service.title }}</strong>
            <span>{{ t.hero.doors.service.text }}</span>
          </router-link>
          <router-link :to="{ path: homePath(locale), hash: '#alianzas' }" class="door partner" @click="contactTopic = 'partner'">
            <strong>{{ t.hero.doors.partner.title }}</strong>
            <span>{{ t.hero.doors.partner.text }}</span>
          </router-link>
        </div>
      </div>
    </div>
    <WorkbenchScene class="stage" />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  min-height: clamp(35rem, calc(100svh - 4rem), 50rem);
  background:
    radial-gradient(40rem 28rem at 12% 8%, rgba(242, 201, 160, 0.45), transparent 70%),
    radial-gradient(36rem 26rem at 92% 92%, rgba(138, 154, 123, 0.22), transparent 70%),
    var(--bg);
}

.inner {
  display: flex;
  align-items: center;
  padding-block: 2.5rem 4rem;
}

.copy {
  position: relative;
  z-index: 1;
  width: min(31rem, 44%);
}

.eyebrow {
  color: var(--accent);
  font-weight: 600;
}

h1 {
  margin-top: 0.7rem;
  font-family: var(--serif);
  font-weight: 600;
  font-size: clamp(2.5rem, 5.4vw, 4.1rem);
  letter-spacing: -0.02em;
  line-height: 1.02;
}

.lead {
  color: var(--muted);
}

.doors {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  margin-top: 1.8rem;
}

.door {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.1rem 1.2rem 1.2rem;
  border-radius: 16px;
  color: var(--surface);
  transition: transform 0.2s ease;
}

.door:hover {
  transform: translateY(-3px);
}

.door strong {
  font-size: 1.1rem;
  line-height: 1.25;
}

.door span {
  font-size: 0.92rem;
  line-height: 1.4;
}

.service {
  background: var(--accent);
}

.partner {
  background: var(--green);
}

.stage {
  position: absolute;
  right: 0;
  bottom: 0;
  width: min(54vw, 860px);
}

@media (max-width: 1100px) {
  .stage {
    width: 52vw;
  }

  .doors {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .hero {
    flex-direction: column;
    min-height: 0;
  }

  .inner {
    padding-block: 2.2rem 0;
  }

  .copy {
    width: 100%;
  }

  .stage {
    position: relative;
    width: 100%;
    margin-top: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .door {
    transition: none;
  }
}
</style>
