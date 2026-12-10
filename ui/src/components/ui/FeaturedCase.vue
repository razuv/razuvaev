<script setup lang="ts">
import { computed } from 'vue';
import type { ProjectItem } from '../../../../shared/settings.types';
import { featuredProjects, projectSummary, workCopy } from '../../data/featured-projects';
import { resolveMediaUrl } from '../../utils/api';
import { projectPath } from '../../utils/project-links';

const props = defineProps<{
  project: ProjectItem;
  feature: (typeof featuredProjects)[number];
  index: number;
  iso: string;
}>();

const isBreloc = computed(() => props.feature.slug === 'breloc');
const mailLogo = computed(() => props.feature.slug === 'otvety-mail' && props.project.info.logo
  ? resolveMediaUrl(props.project.info.logo)
  : undefined);
const image = computed(() => resolveMediaUrl(props.feature.images[0]));
const summary = computed(() => projectSummary(props.project, props.feature.slug, props.iso));
</script>

<template>
  <article class="feature" :class="'feature--' + feature.slug">
    <RouterLink :to="projectPath(index)" class="feature__link">
      <div class="feature__art" :class="{ 'feature__art--brand': mailLogo }" aria-hidden="true">
        <div v-if="mailLogo" class="feature__brand"><img :src="mailLogo" alt="" loading="lazy"></div>
        <img :src="image" alt="" class="feature__shot" loading="lazy" decoding="async">
        <template v-if="isBreloc">
          <img src="/assets/cases/breloc-logo.svg" class="feature__logo" alt="">
          <img src="/assets/cases/breloc-plane.svg" class="feature__plane" alt="">
        </template>
      </div>
      <div class="feature__title">
        <h3>{{project.info.title}}</h3>
        <span>{{project.info.year}}</span>
      </div>
      <p class="feature__description">{{summary}}</p>
      <p v-if="feature.metric" class="feature__metric">
        <strong>{{workCopy(feature.metric.value, iso)}}</strong>
        <span>{{workCopy(feature.metric.label, iso)}}</span>
      </p>
    </RouterLink>
  </article>
</template>

<style scoped>
.feature {
  min-width: 0;
  --surface: #22232a;
  --art-height: clamp(240px, 30cqw, 440px);
}
.feature--breloc { --surface: #151515; }
.feature--relap { --surface: #fdfdfd; }
.feature--otvety-mail { --surface: #ebf1ff; }
.feature--cipr-10 { --surface: #1d2c1a; }
.feature__link { display: block; color: inherit; text-decoration: none; border-radius: 12px; }
.feature__link:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.feature__art {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  height: var(--art-height);
  border-radius: 12px;
  background: var(--surface);
}
.feature__shot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 280ms ease-out;
}
.feature--otvety-mail .feature__shot,
.feature--relap .feature__shot { object-fit: contain; }
.feature__art--brand { display: grid; grid-template-columns: 32% minmax(0, 1fr); align-items: center; }
.feature__art--brand .feature__shot { padding: 18px 30px 18px 0; min-height: 0; }
.feature__brand { display: grid; place-items: center; padding: 18px; }
.feature__brand img { display: block; width: min(94%, 270px); height: auto; max-height: 90px; object-fit: contain; }
.feature--breloc .feature__shot { object-fit: contain; object-position: 70% center; }
.feature__logo {
  position: absolute;
  top: 7%;
  left: 6%;
  width: clamp(122px, 18cqw, 250px);
  max-width: 45%;
  height: auto;
  filter: drop-shadow(0 1px 5px #000b);
}
.feature__plane {
  position: absolute;
  width: clamp(22px, 4.5cqw, 50px);
  top: 53%;
  left: 75%;
  opacity: 0;
  pointer-events: none;
}
.feature__title { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-top: 14px; }
.feature__title h3 { margin: 0; font-size: clamp(26px, 3cqw, 42px); line-height: 1.15; font-weight: 400; }
.feature__title span { color: #a4a4ab; font-size: 14px; white-space: nowrap; }
.feature__description { margin: 8px 0 0; color: #b7b7bf; font-size: 16px; line-height: 24px; max-width: 64ch; }
.feature__metric { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; margin: 12px 0 0; font-size: 14px; line-height: 24px; color: #b7b7bf; }
.feature__metric strong { font-size: 20px; font-weight: 400; color: #fff; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .feature__link:hover .feature__shot { transform: scale(1.025); }
  .feature__link:hover .feature__plane { animation: flyover 1.25s ease-out both; }
}
@keyframes flyover {
  0% { opacity: 0; transform: translate(-150%, 85%) rotate(54deg); }
  24%, 72% { opacity: .8; }
  100% { opacity: 0; transform: translate(170%, -120%) rotate(54deg); }
}
@container page (width < 720px) {
  .feature { --art-height: 238px; }
  .feature__art--brand { grid-template-columns: 1fr; grid-template-rows: 64px minmax(0, 1fr); }
  .feature__brand img { width: 140px; max-height: 38px; }
  .feature__art--brand .feature__shot { padding: 0 12px 10px; }
  .feature--breloc .feature__shot { padding-top: 37px; }
}
</style>
