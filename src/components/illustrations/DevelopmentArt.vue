<script setup lang="ts">
import type { DevelopmentKey } from '../../content/lab'

defineProps<{ name: DevelopmentKey }>()
</script>

<template>
  <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <template v-if="name === 'lazaro'">
      <rect width="320" height="200" fill="#f2d9b8" />
      <circle cx="262" cy="44" r="22" fill="#fbeed9" />
      <path d="M0 128 C60 104 118 132 178 116 C236 100 280 112 320 98 L320 200 L0 200 Z" fill="#dcb98c" />
      <path d="M0 164 L96 164 L132 146 L212 146 L246 168 L320 160 L320 200 L0 200 Z" fill="#9a6b47" />
      <g transform="rotate(-6 140 120)">
        <path d="M196 104 L232 82 L258 118 L252 146" fill="none" stroke="#2b2520" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="232" cy="82" r="8" fill="#f2c9a0" stroke="#2b2520" stroke-width="3" />
        <circle cx="258" cy="118" r="7" fill="#f2c9a0" stroke="#2b2520" stroke-width="3" />
        <circle cx="252" cy="148" r="9" fill="#b5552f" />
        <rect x="76" y="88" width="126" height="36" rx="9" fill="#b5552f" />
        <rect x="76" y="88" width="126" height="10" rx="5" fill="#d0764f" />
        <rect x="92" y="70" width="50" height="20" rx="5" fill="#2b2520" />
        <circle cx="104" cy="80" r="4" fill="#f2c9a0" />
        <g v-for="x in [98, 178]" :key="x">
          <circle :cx="x" cy="130" r="23" fill="#2b2520" />
          <circle :cx="x" cy="130" r="17" fill="none" stroke="#6b5e53" stroke-width="3" stroke-dasharray="5 5" />
          <circle :cx="x" cy="130" r="8" fill="#f2c9a0" />
        </g>
      </g>
    </template>

    <template v-else-if="name === 'laquintasaura'">
      <rect width="320" height="200" fill="#dfe5d2" />
      <circle cx="66" cy="50" r="26" fill="#f3efdd" />
      <path d="M20 170 C34 120 24 96 12 76 M38 170 C48 130 54 116 72 104" fill="none" stroke="#a3b292" stroke-width="7" stroke-linecap="round" />
      <path d="M0 168 C80 158 220 160 320 170 L320 200 L0 200 Z" fill="#8a9a7b" />
      <path d="M134 108 L124 136 L140 152 L130 170 L148 170" fill="none" stroke="#3c4a35" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M36 82 C84 102 112 78 152 76 C186 74 204 82 216 66 C222 50 230 36 250 34 C270 33 286 42 290 54 C280 60 268 60 256 61 C246 66 242 78 232 94 C218 118 196 128 166 126 C134 124 112 112 88 106 C62 100 46 96 36 82 Z" fill="#5f7350" />
      <path d="M88 96 C120 100 136 90 160 90 C190 90 206 96 222 84" fill="none" stroke="#8a9a7b" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12" />
      <path d="M160 114 L178 140 L160 154 L168 170 L186 170" fill="none" stroke="#5f7350" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M214 102 L228 114 L240 108" fill="none" stroke="#5f7350" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="162" cy="104" r="13" fill="none" stroke="#f2c9a0" stroke-width="6" stroke-dasharray="5.2 3" />
      <circle cx="162" cy="104" r="8" fill="#f2c9a0" />
      <circle cx="162" cy="104" r="3" fill="#3c4a35" />
      <circle cx="178" cy="140" r="4.5" fill="#f2c9a0" />
      <circle cx="160" cy="154" r="4" fill="#f2c9a0" />
      <circle cx="260" cy="45" r="4.5" fill="#fffaf3" />
      <circle cx="261" cy="45" r="2.2" fill="#2b2520" />
    </template>

    <template v-else-if="name === 'arm'">
      <rect width="320" height="200" fill="#f0c9ae" />
      <circle cx="92" cy="66" r="50" fill="#f6dcc8" />
      <rect x="0" y="168" width="320" height="32" fill="#8f3f20" />
      <rect x="0" y="168" width="320" height="6" fill="#b5552f" />
      <rect x="64" y="140" width="84" height="28" rx="6" fill="#2b2520" />
      <path d="M78 140 C78 118 134 118 134 140 Z" fill="#b5552f" />
      <path d="M106 124 L124 58" stroke="#fffaf3" stroke-width="22" stroke-linecap="round" />
      <path d="M106 124 L124 58" stroke="#e8dccb" stroke-width="6" stroke-linecap="round" />
      <path d="M124 58 L206 74" stroke="#fffaf3" stroke-width="18" stroke-linecap="round" />
      <path d="M124 58 L206 74" stroke="#e8dccb" stroke-width="5" stroke-linecap="round" />
      <path d="M206 74 L226 106" stroke="#fffaf3" stroke-width="13" stroke-linecap="round" />
      <g fill="#b5552f" stroke="#2b2520" stroke-width="3">
        <circle cx="106" cy="124" r="12" />
        <circle cx="124" cy="58" r="12" />
        <circle cx="206" cy="74" r="10" />
        <circle cx="226" cy="106" r="7" />
      </g>
      <path d="M226 112 L212 124 L214 140 M226 112 L242 122 L242 138" fill="none" stroke="#2b2520" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M228 128 L246 137 L228 146 L210 137 Z" fill="#f0dcc2" />
      <path d="M210 137 L228 146 L228 168 L210 159 Z" fill="#dcbd98" />
      <path d="M246 137 L246 159 L228 168 L228 146 Z" fill="#c9a27d" />
    </template>

    <template v-else>
      <rect width="320" height="200" fill="#cfd8d6" />
      <path d="M0 0 L320 0 L320 22 L0 22 Z" fill="#b3c0be" />
      <path d="M40 22 V150 M120 22 V150 M200 22 V150 M280 22 V150" stroke="#bdc9c7" stroke-width="10" />
      <rect x="0" y="168" width="320" height="32" fill="#6f7f7c" />
      <rect x="18" y="40" width="284" height="18" rx="3" fill="#b5552f" />
      <rect x="18" y="40" width="284" height="6" rx="3" fill="#d0764f" />
      <rect x="10" y="34" width="20" height="30" rx="4" fill="#2b2520" />
      <rect x="290" y="34" width="20" height="30" rx="4" fill="#2b2520" />
      <rect x="168" y="56" width="50" height="20" rx="4" fill="#2b2520" />
      <path d="M193 76 V106" stroke="#2b2520" stroke-width="3" />
      <path d="M193 106 C202 108 202 120 193 120 C188 120 186 117 186 114" fill="none" stroke="#2b2520" stroke-width="4" stroke-linecap="round" />
      <path d="M170 136 L193 120 L216 136" fill="none" stroke="#2b2520" stroke-width="2.5" />
      <rect x="160" y="134" width="66" height="34" rx="3" fill="#9a6b47" />
      <path d="M160 146 H226 M182 134 V168 M204 134 V168" stroke="#7d5335" stroke-width="2.5" />
      <path d="M76 70 L150 168 L24 168 Z" fill="#f2c9a0" opacity="0.5" />
      <g fill="#b5552f">
        <circle v-for="p in [[44, 160], [60, 150], [72, 162], [88, 148], [100, 160], [114, 152], [128, 162], [78, 134], [66, 124], [92, 128]]" :key="p.join()" :cx="p[0]" :cy="p[1]" r="2.6" />
      </g>
      <rect x="62" y="56" width="28" height="15" rx="4" fill="#3c4a35" />
      <circle cx="76" cy="66" r="4" fill="#f2c9a0" />
    </template>
  </svg>
</template>
