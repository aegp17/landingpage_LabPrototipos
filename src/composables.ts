import { ref } from 'vue'

export type ContactTopic = 'service' | 'partner' | 'join' | 'other'

export const contactTopic = ref<ContactTopic>('service')
export const contactMessage = ref('')

let suggested = ''

export function prepareContact(topic: ContactTopic, message = '') {
  contactTopic.value = topic
  if (contactMessage.value === suggested) contactMessage.value = message
  suggested = message
}
