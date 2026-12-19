<script setup lang="ts">
import { computed } from 'vue'
import AboutSection from '../components/sections/AboutSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import GallerySection from '../components/sections/GallerySection.vue'
import HeroSection from '../components/sections/HeroSection.vue'
import JoinSection from '../components/sections/JoinSection.vue'
import PartnersSection from '../components/sections/PartnersSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import ResearchSection from '../components/sections/ResearchSection.vue'
import ResultsSection from '../components/sections/ResultsSection.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import TeamSection from '../components/sections/TeamSection.vue'
import { useI18n } from '../i18n'
import { useRouteHead } from '../seo/head'
import { altLocale, homePath } from '../seo/site'

const { locale, t } = useI18n()

useRouteHead(
  computed(() => ({
    locale: locale.value,
    path: homePath(locale.value),
    altPath: homePath(altLocale(locale.value)),
    title: t.value.meta.title,
    description: t.value.meta.description,
  })),
)
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <ResearchSection />
    <ProjectsSection />
    <ResultsSection />
    <ServicesSection />
    <GallerySection />
    <PartnersSection />
    <TeamSection />
    <JoinSection />
    <ContactSection />
  </main>
</template>
