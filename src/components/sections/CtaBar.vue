<script setup lang="ts">
import { prepareContact, type ContactTopic } from '../../composables'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

defineProps<{ text: string; action: string; topic: ContactTopic }>()

const { locale } = useI18n()
</script>

<template>
  <div class="cta">
    <p>{{ text }}</p>
    <router-link :to="{ path: homePath(locale), hash: '#contacto' }" class="btn" @click="prepareContact(topic)">{{ action }}</router-link>
  </div>
</template>

<style scoped>
.cta {
  display: grid;
  justify-items: center;
  gap: 1.2rem;
  margin-top: clamp(2.6rem, 6vw, 4.2rem);
  text-align: center;
}

p {
  max-width: 34rem;
  font-size: clamp(1.2rem, 2vw, 1.45rem);
  font-weight: 600;
  line-height: 1.3;
  text-wrap: balance;
}
</style>
