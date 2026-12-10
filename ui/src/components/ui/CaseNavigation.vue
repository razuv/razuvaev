<script setup lang="ts">
import { computed } from 'vue'
import LogoIcon from '../icons/LogoIcon.vue'
import type { SettingsType } from '../../types/api.types'
import { getData, getLanguageIso } from '../../utils/api'
import { projectPath } from '../../utils/project-links'

const props = withDefaults(defineProps<{ currentIndex?: number; lightBackground?: boolean }>(), {
  currentIndex: -1,
})

const projects = (getData('projects') as SettingsType['projects'][number]).items
const locale = getLanguageIso()
const navigationLabel = locale === 'ru' ? 'Навигация по кейсам' : locale === 'sr' ? 'Навигација кроз пројекте' : 'Case navigation'
const homeLabel = locale === 'ru' ? 'На главную' : locale === 'sr' ? 'На почетну' : 'Back to work'

function adjacent(direction: -1 | 1) {
  for (let index = props.currentIndex + direction; index >= 0 && index < projects.length; index += direction) {
    const project = projects[index]
    if (project.rules.details && !project.rules.nda) {
      return { title: project.info.title, path: projectPath(index) }
    }
  }
}

const previous = computed(() => adjacent(-1))
const next = computed(() => adjacent(1))
</script>

<template>
  <nav class="case-navigation" :class="{ 'case-navigation--light': lightBackground }" :aria-label="navigationLabel">
    <RouterLink v-if="previous" class="case-navigation__previous" :to="previous.path">
      <i class="case-navigation__arrow case-navigation__arrow--left" aria-hidden="true" />
      <span>{{ previous.title }}</span>
    </RouterLink>
    <RouterLink class="case-navigation__home" to="/works" :aria-label="homeLabel">
      <LogoIcon aria-hidden="true" />
    </RouterLink>
    <RouterLink v-if="next" class="case-navigation__next" :to="next.path">
      <span>{{ next.title }}</span>
      <i class="case-navigation__arrow case-navigation__arrow--right" aria-hidden="true" />
    </RouterLink>
  </nav>
</template>

<style scoped>
.case-navigation {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  margin: 48px 20px 0;
}

.case-navigation a {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 32px;
  max-width: 100%;
  padding: 0 8px;
  border-radius: 100px;
  background: rgba(255, 255, 255, .15);
  color: inherit;
  font-size: 16px;
  line-height: 24px;
  text-decoration: none;
  transition: background-color .18s, color .18s;
}

.case-navigation a span {
  overflow: hidden;
  color: inherit;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.case-navigation--light a { background: rgba(0, 0, 0, .15); }
.case-navigation a:hover { background: #fff; color: #000; }
.case-navigation a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.case-navigation__previous { grid-column: 1; justify-self: end; }
.case-navigation .case-navigation__home { grid-column: 2; width: 32px; padding: 4px; }
.case-navigation__next { grid-column: 3; justify-self: start; }
.case-navigation svg { width: 24px; height: 24px; }

.case-navigation__arrow {
  width: 20px;
  height: 20px;
  flex: none;
  background: currentColor;
  mask: center / contain no-repeat;
}

.case-navigation__arrow--left { mask-image: url('/assets/icons/arrow-left-white.svg'); }
.case-navigation__arrow--right { mask-image: url('/assets/icons/arrow-right-white.svg'); }

@container page (width < 720px) {
  .case-navigation { margin-top: 32px; }
}
</style>
