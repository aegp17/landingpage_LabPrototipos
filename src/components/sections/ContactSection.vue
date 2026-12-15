<script setup lang="ts">
import ContactForm from './ContactForm.vue'
import { CONTACT_FORM_KEY, FACEBOOK_URL, IS_DRAFT, X_URL, mapUrl, people } from '../../content/lab'
import { useI18n } from '../../i18n'

const { locale, t } = useI18n()
const showForm = Boolean(CONTACT_FORM_KEY) || IS_DRAFT
</script>

<template>
  <section id="contacto" class="section contact">
    <div class="wrap">
      <h2>{{ t.contact.title }}</h2>
      <p class="lead">{{ t.contact.lead }}</p>
      <div class="grid">
        <dl>
          <dt>{{ t.contact.person }}</dt>
          <dd>{{ people.jesus.name }}</dd>
          <dt>{{ t.contact.address }}</dt>
          <dd>
            <span v-for="line in t.contact.addressLines" :key="line" class="line">{{ line }}</span>
            <iframe :src="mapUrl(locale)" :title="t.contact.map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </dd>
          <dt>{{ t.contact.social }}</dt>
          <dd class="social">
            <a :href="X_URL" aria-label="X" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
            </a>
            <a :href="FACEBOOK_URL" aria-label="Facebook" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
          </dd>
        </dl>
        <ContactForm v-if="showForm" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--accent);
  color: var(--surface);
}

.lead {
  color: #e6efff;
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2.4rem clamp(2rem, 6vw, 5rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

dt:not(:first-child) {
  margin-top: 1.2rem;
}

dt {
  color: var(--mist);
}

iframe {
  display: block;
  width: 100%;
  height: 17rem;
  margin-top: 0.9rem;
  border: 0;
  border-radius: var(--radius);
  background: var(--mist);
}

.line {
  display: block;
}

.social {
  display: flex;
  gap: 0.4rem;
  margin-left: -0.6rem;
}

.social a {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 12px;
}

.social a:hover {
  background: rgb(255 255 255 / 0.16);
}

.social a:focus-visible {
  outline-color: var(--surface);
}

.social svg {
  width: 1.55rem;
  fill: currentColor;
}

@media (max-width: 860px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
