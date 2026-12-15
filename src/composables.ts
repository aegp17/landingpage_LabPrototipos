import { ref } from 'vue'

export type ContactTopic = 'service' | 'partner' | 'join' | 'other'

export const contactTopic = ref<ContactTopic>('service')
