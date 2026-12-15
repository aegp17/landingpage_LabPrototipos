<script setup lang="ts">
import ContactForm from './ContactForm.vue'
import { CONTACT_EMAIL, CONTACT_FORM_KEY, FACEBOOK_URL, IS_DRAFT, MAP_URL, X_URL, people } from '../../content/lab'
import { useI18n } from '../../i18n'

const { t } = useI18n()
const showForm = Boolean(CONTACT_FORM_KEY) || IS_DRAFT
</script>

<template>
  <section id="contacto" class="section contact">
    <div class="wrap">
      <h2>{{ t.contact.title }}</h2>
      <p class="lead">{{ t.contact.lead }}</p>
      <div class="grid">
        <dl>
          <dt>{{ t.contact.email }}</dt>
          <dd><a class="link mail" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a></dd>
          <dt>{{ t.contact.person }}</dt>
          <dd>{{ people.jesus.name }}</dd>
          <dt>{{ t.contact.address }}</dt>
          <dd>
            <span v-for="line in t.contact.addressLines" :key="line" class="line">{{ line }}</span>
            <a class="link" :href="MAP_URL">{{ t.contact.map }}</a>
          </dd>
          <dt>{{ t.contact.social }}</dt>
          <dd class="social">
            <a class="link" :href="X_URL">X</a>
            <a class="link" :href="FACEBOOK_URL">Facebook</a>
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

dl .link {
  color: var(--surface);
}

dl .link:focus-visible {
  outline-color: var(--surface);
}

.mail {
  font-size: 1.25rem;
  overflow-wrap: anywhere;
}

.line {
  display: block;
}

.social {
  display: flex;
  gap: 1.2rem;
}

@media (max-width: 860px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
