<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

import RepoListbox from '../listbox/RepoListbox.vue';
import NavigationItem from './NavigationItem.vue';
import type { WebLayoutNavigationItem, WebLayoutPage, WebLayoutValue } from './types';

const props = withDefaults(
  defineProps<{
    /** 左侧导航数据 */
    navigationItems: WebLayoutNavigationItem[];
    /** 已打开的页面页签 */
    openPages: WebLayoutPage[];
    /** 当前激活页面 */
    activePage: WebLayoutValue | null;
    /** 导航切换为抽屉的容器宽度阈值 */
    compactBreakpoint?: number;
    /** 桌面端侧栏最大宽度 */
    sidebarWidth?: number;
    /** 导航区域无障碍标签 */
    navigationLabel?: string;
    /** 导航开关按钮标签 */
    toggleNavigationLabel?: string;
    /** 页签列表无障碍标签 */
    pagesLabel?: string;
    /** 页面关闭按钮标签 */
    closeLabel?: string;
    /** 页面内容区域无障碍标签 */
    workspaceLabel?: string;
  }>(),
  {
    compactBreakpoint: 720,
    sidebarWidth: 240,
    navigationLabel: 'Page navigation',
    toggleNavigationLabel: 'Toggle page navigation',
    pagesLabel: 'Open pages',
    closeLabel: 'Close',
    workspaceLabel: 'Page content',
  },
);

const emit = defineEmits<{
  navigate: [value: WebLayoutValue];
  'activate-page': [value: WebLayoutValue];
  'close-page': [value: WebLayoutValue];
}>();

const shellRef = useTemplateRef<HTMLElement>('shell');
const isCompact = ref(false);
const isNavigationOpen = ref(false);
let resizeObserver: ResizeObserver | null = null;

const navigationLabels = computed<Record<string | number, string>>(() =>
  Object.fromEntries(props.navigationItems.map((item) => [item.value, item.label])),
);

const shellStyle = computed<Record<string, string>>(() => ({
  '--web-layout-sidebar-width': `${props.sidebarWidth}px`,
}));

function updateCompactState(width: number): void {
  isCompact.value = width < props.compactBreakpoint;
  if (!isCompact.value) {
    isNavigationOpen.value = false;
  }
}

function handleWindowResize(): void {
  updateCompactState(shellRef.value?.clientWidth ?? window.innerWidth);
}

function handleNavigationChange(value: string | number | null): void {
  if (value === null) return;

  isNavigationOpen.value = false;
  emit('navigate', value);
}

function handleClosePage(value: WebLayoutValue): void {
  if (props.openPages.length <= 1) return;
  emit('close-page', value);
}

function resolveNavigationItem(value: WebLayoutValue): WebLayoutNavigationItem {
  return (
    props.navigationItems.find((item) => item.value === value) ?? {
      value,
      label: String(value),
    }
  );
}

watch(
  () => props.compactBreakpoint,
  () => {
    updateCompactState(shellRef.value?.clientWidth ?? window.innerWidth);
  },
);

onMounted(() => {
  const shell = shellRef.value;
  if (!shell) return;

  updateCompactState(shell.clientWidth);
  if (typeof ResizeObserver === 'undefined') {
    window.addEventListener('resize', handleWindowResize);
    return;
  }

  resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (entry) updateCompactState(entry.contentRect.width);
  });
  resizeObserver.observe(shell);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  window.removeEventListener('resize', handleWindowResize);
});
</script>

<template>
  <div
    ref="shell"
    class="web-layout"
    :class="{
      'web-layout--compact': isCompact,
      'web-layout--navigation-open': isNavigationOpen,
    }"
    :style="shellStyle"
    @keydown.esc="isNavigationOpen = false"
  >
    <button
      v-if="isCompact && isNavigationOpen"
      type="button"
      class="web-layout__backdrop"
      :aria-label="toggleNavigationLabel"
      @click="isNavigationOpen = false"
    ></button>

    <aside
      class="web-layout__sidebar"
      :aria-label="navigationLabel"
      :aria-hidden="isCompact && !isNavigationOpen ? 'true' : undefined"
      :inert="isCompact && !isNavigationOpen"
    >
      <header class="web-layout__sidebar-header">
        <div class="web-layout__sidebar-header-content">
          <slot name="sidebar-header" />
        </div>
        <button
          v-if="isCompact"
          type="button"
          class="web-layout__sidebar-close"
          :aria-label="toggleNavigationLabel"
          @click="isNavigationOpen = false"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <nav class="web-layout__navigation">
        <RepoListbox
          class="web-layout__listbox"
          :items="navigationItems"
          :labels="navigationLabels"
          :model-value="activePage"
          @update:model-value="handleNavigationChange"
        >
          <template #item="{ item, label }">
            <slot
              name="navigation-item"
              :item="resolveNavigationItem(item.value)"
              :label="label ?? String(item.value)"
            >
              <NavigationItem
                :item="resolveNavigationItem(item.value)"
                :label="label ?? String(item.value)"
              />
            </slot>
          </template>
        </RepoListbox>
      </nav>

      <footer v-if="$slots['sidebar-footer']" class="web-layout__sidebar-footer">
        <slot name="sidebar-footer" />
      </footer>
    </aside>

    <main class="web-layout__workspace" :aria-label="workspaceLabel">
      <header class="web-layout__page-bar">
        <button
          v-if="isCompact"
          type="button"
          class="web-layout__navigation-toggle"
          :aria-label="toggleNavigationLabel"
          :aria-expanded="isNavigationOpen"
          @click="isNavigationOpen = true"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div class="web-layout__tabs" role="tablist" :aria-label="pagesLabel">
          <div
            v-for="page in openPages"
            :key="page.value"
            class="web-layout__tab"
            :class="{ 'web-layout__tab--active': page.value === activePage }"
          >
            <button
              type="button"
              role="tab"
              class="web-layout__tab-button"
              :aria-selected="page.value === activePage"
              @click="emit('activate-page', page.value)"
            >
              <span>{{ page.label }}</span>
            </button>
            <button
              type="button"
              class="web-layout__tab-close"
              :disabled="openPages.length <= 1"
              :aria-label="`${closeLabel} ${page.label}`"
              :title="`${closeLabel} ${page.label}`"
              @click="handleClosePage(page.value)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <section class="web-layout__content">
        <slot />
      </section>
    </main>
  </div>
</template>

<style scoped>
.web-layout {
  --web-layout-sidebar-width: 240px;

  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--color-canvas);
  color: var(--color-text-primary);
}

.web-layout__sidebar {
  z-index: 20;
  display: flex;
  flex: 0 0 clamp(13rem, 20vw, var(--web-layout-sidebar-width));
  flex-direction: column;
  width: clamp(13rem, 20vw, var(--web-layout-sidebar-width));
  min-width: 0;
  height: 100%;
  border-right: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.web-layout__sidebar-header {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  min-height: 3.5rem;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.web-layout__sidebar-header-content {
  flex: 1;
  min-width: 0;
}

.web-layout__sidebar-close,
.web-layout__navigation-toggle {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.web-layout__sidebar-close:hover,
.web-layout__navigation-toggle:hover {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.web-layout__sidebar-close svg,
.web-layout__navigation-toggle svg,
.web-layout__tab-close svg {
  width: 1.125rem;
  height: 1.125rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.web-layout__navigation {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.web-layout__listbox {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: var(--space-2);
  border: 0;
  border-radius: 0;
  background: transparent;
}

.web-layout__listbox :deep(.lb-item) {
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-3);
  color: var(--color-text-secondary);
  font-size: var(--font-size-md);
  border-radius: var(--radius-md);
}

.web-layout__listbox :deep(.lb-item[data-highlighted]),
.web-layout__listbox :deep(.lb-item:focus-visible) {
  outline: 2px solid var(--color-focus);
  outline-offset: -2px;
}

.web-layout__listbox :deep(.lb-item[data-state='checked']) {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}

.web-layout__sidebar-footer {
  flex: 0 0 auto;
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-border);
}

.web-layout__workspace {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--color-surface);
}

.web-layout__page-bar {
  display: flex;
  flex: 0 0 auto;
  align-items: stretch;
  min-width: 0;
  min-height: 3.5rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.web-layout__navigation-toggle {
  align-self: center;
  margin-inline-start: var(--space-2);
}

.web-layout__tabs {
  display: flex;
  flex: 1;
  align-items: stretch;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

.web-layout__tab {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  min-width: 7rem;
  max-width: 15rem;
  border-inline-end: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.web-layout__tab--active {
  background: var(--color-surface);
  color: var(--color-text-primary);
  box-shadow: inset 0 -2px 0 var(--color-primary);
}

.web-layout__tab-button {
  min-width: 0;
  height: 100%;
  flex: 1;
  padding: var(--space-3) var(--space-2) var(--space-3) var(--space-4);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.web-layout__tab-button span {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.web-layout__tab-close {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  margin-inline-end: var(--space-2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}

.web-layout__tab-close:hover:not(:disabled) {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.web-layout__tab-close:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.web-layout__content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.web-layout__backdrop {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: block;
  width: 100%;
  height: 100%;
  background: var(--color-overlay-soft);
}

.web-layout--compact .web-layout__sidebar {
  position: absolute;
  inset: 0 auto 0 0;
  width: min(85vw, var(--web-layout-sidebar-width));
  max-width: 20rem;
  transform: translateX(-100%);
  transition: transform var(--duration-normal) var(--ease-standard);
  box-shadow: var(--shadow-window);
}

.web-layout--compact.web-layout--navigation-open .web-layout__sidebar {
  transform: translateX(0);
}

@media (prefers-reduced-motion: reduce) {
  .web-layout--compact .web-layout__sidebar {
    transition: none;
  }
}
</style>
