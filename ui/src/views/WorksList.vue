<script setup lang="ts">
import { computed } from 'vue';
import type { ProjectItem, SettingsType } from '../types/api.types';
import { getData, getLanguageIso } from '../utils/api';
import { projectSlugs } from '../utils/project-links';
import { featuredProjects, projectSummary, workCopy, type WorkCategory } from '../data/featured-projects';
import FeaturedCase from '../components/ui/FeaturedCase.vue';
import UiCard from '../components/ui/ui-card/UiCard.vue';

const props = defineProps<{ activeCategory: WorkCategory | null }>();
const iso = getLanguageIso();
const projects = (getData('projects') as SettingsType['projects'][number]).items;
const biography = getData('biography') as SettingsType['biography'][number];
const slugs = projectSlugs();
const works = projects.map((project, index) => ({ project, index, slug: slugs[index] || '' }));
const groups = [
  { id: 'product' as const, label: workCopy(['Продукт', 'Product', 'Производ'], iso) },
  { id: 'communication' as const, label: workCopy(['Коммуникация', 'Communication', 'Комуникација'], iso) },
];

const highlighted = featuredProjects.flatMap(feature => {
  const match = works.find(work => work.slug === feature.slug || feature.aliases?.includes(work.slug));
  return match && match.project.rules.details && !match.project.rules.nda && match.project.rules.listing !== 'archive'
    ? [{ ...match, feature }]
    : [];
});
const featuredIndexes = new Set(highlighted.map(work => work.index));
const activeGroups = computed(() => groups
  .filter(group => !props.activeCategory || group.id === props.activeCategory)
  .map(group => ({ ...group, items: highlighted.filter(work => work.feature.category === group.id) }))
  .filter(group => group.items.length));

const productTags = ['Product', 'Продукт', 'Производ', biography.categories?.[0]];
const communicationTags = [
  'Communication', 'Коммуникация', 'Комуникација', 'Event', 'Ивент', 'Догађај',
  'Art Direction', 'Арт-дирекшн', 'Арт дирекција', 'Branding', 'Брендинг', 'Брендирање',
  biography.categories?.[1], biography.categories?.[3], biography.categories?.[4], biography.categories?.[5],
];
const matchesCategory = (project: ProjectItem, category: WorkCategory) => {
  const tags = category === 'product' ? productTags : communicationTags;
  return project.details.tags?.some(tag => tags.includes(tag)) ?? false;
};
const otherWorks = computed(() => works.filter(({ project, index }) => !featuredIndexes.has(index)
  && (!props.activeCategory || matchesCategory(project, props.activeCategory))));
const showCharleroi = computed(() => props.activeCategory !== 'product');
</script>

<template>
  <div class="works-collection">
    <section v-for="group in activeGroups" :key="group.id" class="feature-group" :aria-labelledby="'work-' + group.id">
      <h2 :id="'work-' + group.id">{{group.label}}</h2>
      <div class="feature-grid">
        <FeaturedCase
          v-for="work in group.items"
          :key="work.slug"
          :project="work.project"
          :feature="work.feature"
          :index="work.index"
          :iso="iso"
        />
      </div>
    </section>

    <section v-if="showCharleroi || otherWorks.length" class="other-works" aria-labelledby="other-works-title">
      <h2 id="other-works-title">{{workCopy(['Другие работы', 'More work', 'Други радови'], iso)}}</h2>
      <div class="works-grid">
        <UiCard
          v-if="showCharleroi"
          title="Charleroi"
          year="2026"
          link=""
          :summary="workCopy(['Узкий акцидентный гротеск', 'Condensed display sans serif', 'Уски дисплеј гротеск'], iso)"
          :images="[{ link: '/assets/charleroi/cover.png' }]"
          :is-details="true"
          :is-nda="false"
          case-path="/works/charleroi"
        />
        <UiCard
          v-for="{ project, index, slug } in otherWorks"
          :key="project.id || index"
          :index="index"
          :title="project.info.title"
          :year="project.info.year"
          :link="project.info.link"
          :images="project.info.images"
          :detail-image="!project.rules.nda ? project.details.blocks?.find(block => !block.hidden && block.images?.[0])?.images?.[0] : undefined"
          :summary="projectSummary(project, slug, iso)"
          :is-details="project.rules.details"
          :is-nda="project.rules.nda"
          :nda-password="project.rules.ndaPassword"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.works-collection { padding: 0 20px; }
.feature-group { margin: 0 0 64px; }
.feature-group h2, .other-works h2 { margin: 0 0 20px; color: inherit; font-size: 32px; line-height: 40px; font-weight: 400; }
.feature-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 20px; }
.feature-grid > :first-child { grid-column: 1 / -1; --art-height: clamp(300px, 40cqw, 510px); }
.other-works { border-top: 1px solid #ffffff30; }
.other-works h2 { padding-top: 24px; }
.works-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 20px; padding-top: 12px; }
@container page (width < 1440px) { .works-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@container page (width < 1080px) { .works-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container page (width < 720px) {
  .works-collection { padding: 0 12px; }
  .feature-group { margin-bottom: 48px; }
  .feature-group h2, .other-works h2 { font-size: 24px; line-height: 32px; }
  .feature-grid, .works-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .feature-grid > :first-child { --art-height: 238px; }
}
</style>
