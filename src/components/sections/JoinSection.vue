<script setup lang="ts">
import { prepareContact } from '../../composables'
import { CONTACT_EMAIL } from '../../content/lab'
import { useI18n } from '../../i18n'
import { homePath } from '../../seo/site'

const { locale, t } = useI18n()
</script>

<template>
  <section id="unete" class="section">
    <div class="wrap">
      <h2>{{ t.join.title }}</h2>
      <p class="lead">{{ t.join.lead }}</p>
      <div class="openings">
        <article v-for="o in t.join.openings" :key="o.title">
          <h3>{{ o.title }}</h3>
          <dl>
            <dt>{{ t.join.labels.who }}</dt>
            <dd>{{ o.who }}</dd>
            <dt>{{ t.join.labels.when }}</dt>
            <dd>{{ o.when }}</dd>
            <dt>{{ t.join.labels.how }}</dt>
            <dd>{{ o.how }}</dd>
          </dl>
          <router-link
            :to="{ path: homePath(locale), hash: '#contacto' }"
            class="btn"
            :aria-label="`${t.join.apply}: ${o.title}`"
            @click="prepareContact('join', `${t.join.applyMessage} ${o.title}.`)"
          >
            {{ t.join.apply }}
          </router-link>
        </article>
      </div>
      <p class="send">
        {{ t.join.send }} <a class="link" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>. {{ t.join.other }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.section {
  background: var(--ice);
}

.openings {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: clamp(2rem, 4vw, 3rem);
}

article {
  display: flex;
  flex-direction: column;
  padding: 1.6rem;
  border-radius: var(--radius);
  background: var(--surface);
}

h3 {
  font-size: 1.5rem;
}

dt {
  margin-top: 1rem;
  font-weight: 650;
}

dd {
  line-height: 1.45;
  color: var(--muted);
}

.btn {
  align-self: flex-start;
  margin-top: auto;
}

dl {
  margin-bottom: 1.6rem;
}

.send {
  max-width: 40rem;
  margin: 2rem auto 0;
  text-align: center;
}

@media (max-width: 860px) {
  .openings {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
