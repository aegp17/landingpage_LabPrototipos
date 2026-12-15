<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { contactMessage, contactTopic, type ContactTopic } from '../../composables'
import { CONTACT_EMAIL, CONTACT_FORM_ENDPOINT, CONTACT_FORM_KEY, IS_DRAFT } from '../../content/lab'
import { useI18n } from '../../i18n'
import { absoluteUrl, homePath } from '../../seo/site'

const { locale, t } = useI18n()
const status = ref<'idle' | 'sending' | 'sent' | 'failed' | 'draft'>('idle')
const topics: ContactTopic[] = ['service', 'partner', 'join', 'other']
const subject = computed(() => `${t.value.contact.form.topics[contactTopic.value]} · labprotounet.com`)
const returnUrl = computed(() => `${absoluteUrl(homePath(locale.value))}?sent=1#contacto`)

onMounted(() => {
  if (new URLSearchParams(window.location.search).has('sent')) status.value = 'sent'
})

async function submit(event: Event) {
  const form = event.target as HTMLFormElement
  if (IS_DRAFT) {
    status.value = 'draft'
    return
  }
  status.value = 'sending'
  const data = new FormData(form)
  data.delete('redirect')
  let response: Response
  try {
    response = await fetch(CONTACT_FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
  } catch {
    if (navigator.onLine) form.submit()
    else status.value = 'failed'
    return
  }
  if (response.ok) {
    status.value = 'sent'
    form.reset()
    contactMessage.value = ''
  } else {
    status.value = 'failed'
  }
}
</script>

<template>
  <form :action="CONTACT_FORM_ENDPOINT" method="post" @submit.prevent="submit">
    <input type="hidden" name="access_key" :value="CONTACT_FORM_KEY" />
    <input type="hidden" name="from_name" value="labprotounet.com" />
    <input type="hidden" name="subject" :value="subject" />
    <input type="hidden" name="redirect" :value="returnUrl" />
    <div class="field full">
      <label for="contact-topic">{{ t.contact.form.topic }}</label>
      <select id="contact-topic" v-model="contactTopic" name="topic">
        <option v-for="topic in topics" :key="topic" :value="topic">{{ t.contact.form.topics[topic] }}</option>
      </select>
    </div>
    <div class="field">
      <label for="contact-name">{{ t.contact.form.name }}</label>
      <input id="contact-name" name="name" type="text" autocomplete="name" required maxlength="120" />
    </div>
    <div class="field">
      <label for="contact-email">{{ t.contact.form.email }}</label>
      <input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="160" />
    </div>
    <div class="field full">
      <label for="contact-organization">{{ t.contact.form.organization }}</label>
      <input id="contact-organization" name="organization" type="text" autocomplete="organization" maxlength="160" />
    </div>
    <div class="field full">
      <label for="contact-message">{{ t.contact.form.message }}</label>
      <textarea id="contact-message" v-model="contactMessage" name="message" rows="5" required maxlength="4000"></textarea>
    </div>
    <input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <div class="full actions">
      <button type="submit" class="btn" :disabled="status === 'sending'">
        {{ status === 'sending' ? t.contact.form.sending : t.contact.form.send }}
      </button>
      <p class="privacy">{{ t.contact.form.privacy }}</p>
    </div>
    <p class="full status" role="status">
      <template v-if="status === 'sent'">{{ t.contact.form.sent }}</template>
      <template v-else-if="status === 'draft'">{{ t.contact.form.draft }}</template>
      <template v-else-if="status === 'failed'">
        {{ t.contact.form.failed }} <a class="link" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
      </template>
    </p>
  </form>
</template>

<style scoped>
form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.1rem 1rem;
  padding: clamp(1.3rem, 3vw, 2.2rem);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--ink);
}

.full {
  grid-column: 1 / -1;
}

label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 600;
}

input:not(.trap, [type='hidden']),
select,
textarea {
  width: 100%;
  min-height: 3rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--field);
  border-radius: 10px;
  background: var(--surface);
  color: inherit;
  font: inherit;
}

select {
  padding-right: 2.6rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%230a1d4d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 0.75rem;
}

textarea {
  display: block;
  resize: vertical;
}

.trap {
  display: none;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem 1.2rem;
}

.privacy {
  flex: 1 1 16rem;
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.45;
}

.status {
  font-weight: 600;
}

.status:empty {
  display: none;
}

@media (max-width: 560px) {
  form {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
