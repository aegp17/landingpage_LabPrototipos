export const CONTACT_EMAIL = 'jmgarcia@unet.edu.ve'
export const CONTACT_FORM_KEY = 'b416ed21-fc9d-4601-a3e8-42e4c2be4613'
export const CONTACT_FORM_ENDPOINT = 'https://api.web3forms.com/submit'
export const IS_DRAFT = import.meta.env.VITE_DRAFT === '1'

export const UNIVERSITY_URL = 'https://www.unet.edu.ve'
export const mapUrl = (locale: string) =>
  `https://www.google.com/maps?q=Universidad%20Nacional%20Experimental%20del%20T%C3%A1chira&z=15&hl=${locale}&output=embed`
export const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/'
export const X_URL = 'https://x.com/LabProtoUNET'
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100066564283621'
export const FOUNDED = '1995'
export const UPDATED = '2026-12-15'

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi}`
}

export function orcidUrl(id: string): string {
  return `https://orcid.org/${id}`
}

export type SectionId = 'investigacion' | 'proyectos' | 'servicios' | 'alianzas' | 'equipo' | 'unete' | 'contacto'

export const developments = [
  { key: 'lazaro', doi: '10.1016/j.riai.2016.09.012', year: 2017 },
  { key: 'laquintasaura', doi: '10.18273/revuin.v18n4-2019004', year: 2019 },
  { key: 'arm', doi: '10.18273/revuin.v18n4-2019017', year: 2019 },
  { key: 'crane', doi: '10.1109/TLA.2023.10015213', year: 2023 },
] as const

export type DevelopmentKey = (typeof developments)[number]['key']

interface Publication {
  title: string
  authors: string
  venue: string
  year: number
  url: string
  lang: 'en' | 'es'
}

export const publications: Publication[] = [
  {
    title: 'Towards Resilient and Decarbonized Energy Systems: A Multi-Agent Approach to Microgrid Coordination',
    authors: 'Marcel García, Jose Aguilar, Donghui Shi',
    venue: 'Renewable Energy Focus',
    year: 2026,
    url: doiUrl('10.1016/j.ref.2026.100874'),
    lang: 'en',
  },
  {
    title: 'Slippage Down on Rolling Mobile Robots While Overcoming Inclined Obstacles',
    authors: 'Jesús M. García, Franklyn G. Duarte',
    venue: 'Acta Mechanica et Automatica',
    year: 2025,
    url: doiUrl('10.2478/ama-2025-0065'),
    lang: 'en',
  },
  {
    title: 'Overcoming obstacles with variable geometry and inclination by rolling mobile robots using their arm',
    authors: 'Jesús Marcey García, Franklyn Duarte',
    venue: 'Robotica',
    year: 2025,
    url: doiUrl('10.1017/s0263574725000542'),
    lang: 'en',
  },
  {
    title: 'Modelo para la Construcción de Políticas Públicas con el Uso de Tecnologías Emergentes bajo el Enfoque 4.5',
    authors: 'Angel Gil, Marcelita Arroyo, Jesús M. García',
    venue: 'CoNCISa 2024',
    year: 2024,
    url: 'https://concisa.net.ve/memorias/CoNCISa2024/CoNCISa2024-p002-005.pdf',
    lang: 'es',
  },
  {
    title: 'Mobile rolling robots designed to overcome obstacles: A review',
    authors: 'Jesús M. García, Franklyn G. Duarte',
    venue: 'Forces in Mechanics',
    year: 2024,
    url: doiUrl('10.1016/j.finmec.2024.100283'),
    lang: 'en',
  },
  {
    title:
      'An Autonomous Distributed Coordination Strategy for Sustainable Consumption in a Microgrid Based on a Bio-Inspired Approach',
    authors: 'Marcel García, Jose Aguilar, María D. R-Moreno',
    venue: 'Energies',
    year: 2024,
    url: doiUrl('10.3390/en17030757'),
    lang: 'en',
  },
]

export const projectSpans = [
  { from: 2016, to: 2026 },
  { from: 2023, to: 2026 },
  { from: 2025, to: 2026 },
  { from: 2025, to: 2026 },
] as const

export const people = {
  jesus: {
    name: 'Dr. Jesús Marcey García Caicedo',
    surname: 'García Caicedo',
    photo: '/team/jesus-garcia.webp',
    orcid: '0000-0001-5466-9429',
    linkedin: 'https://www.linkedin.com/in/jmarceyg/',
  },
  franklyn: {
    name: 'Dr. Franklyn Gerardo Duarte',
    surname: 'Duarte',
    photo: '/team/franklyn-duarte.webp',
    orcid: '0009-0009-2143-1436',
    linkedin: '',
  },
  marcel: {
    name: 'Dr. Marcel Simeón García Medina',
    surname: 'García Medina',
    photo: '/team/marcel-garcia.webp',
    orcid: '0000-0001-6912-5256',
    linkedin: 'https://www.linkedin.com/in/garciamsu/',
  },
  grecia: {
    name: 'Ing. Grecia Alessandra Mendoza Sierra',
    surname: 'Mendoza Sierra',
    photo: '/team/grecia-mendoza.webp',
    orcid: '',
    linkedin: '',
  },
  angel: {
    name: 'Dr. Angel Eduardo Gil Pérez',
    surname: 'Gil Pérez',
    photo: '/team/angel-gil.webp',
    orcid: '0000-0002-4150-5246',
    linkedin: 'https://www.linkedin.com/in/angeleduardogil/',
  },
} as const

export type PersonKey = keyof typeof people

export const gallery = [
  { key: 'taller-torno', full: true },
  { key: 'robots-rover', full: false },
  { key: 'robot-estudiante', full: false },
  { key: 'taller-fresadora', full: true },
  { key: 'equipo-computadoras', full: false },
  { key: 'taller-prensa', full: true },
  { key: 'competencias', full: false },
  { key: 'taller-tornos', full: true },
] as const

export type GalleryKey = (typeof gallery)[number]['key']
