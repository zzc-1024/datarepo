<script setup lang="ts">
import { WebLayout as WebLayoutShell } from '@repo/components';
import type { WebLayoutNavigationItem, WebLayoutPage, WebLayoutValue } from '@repo/components';
import { useI18n } from '@repo/composables';
import { computed, defineAsyncComponent, markRaw, onMounted, ref, shallowRef } from 'vue';
import type { Component } from 'vue';

import { loadRouteDefinitions } from '@/router';
import type { RouteDefinition, RouteIcon } from '@/router/routeTypes';

interface OpenPage {
  id: string;
  component: Component;
}

const { t } = useI18n();
const routes = shallowRef<RouteDefinition[]>([]);
const openPages = shallowRef<OpenPage[]>([]);
const activePage = ref<string | null>(null);
const isLoading = ref(true);
const navigationError = ref('');

function getIconPaths(icon: RouteIcon): string[] {
  if (icon.type !== 'svg') return [];

  const paths: string[] = [];
  icon.draw((pathData) => paths.push(pathData));
  return paths;
}

function getNavigationIcon(icon: RouteIcon): WebLayoutNavigationItem['icon'] {
  if (icon.type === 'asset') {
    return { type: 'image', src: icon.value };
  }

  return { type: 'svg', paths: getIconPaths(icon) };
}

const navigationItems = computed<WebLayoutNavigationItem[]>(() =>
  routes.value.map((route) => ({
    value: route.path,
    label: t.value(route.meta.name),
    icon: getNavigationIcon(route.meta.icon),
  })),
);

const pageTabs = computed<WebLayoutPage[]>(() =>
  openPages.value.map((page) => {
    const route = routes.value.find((item) => item.path === page.id);
    return {
      value: page.id,
      label: route ? t.value(route.meta.name) : page.id,
    };
  }),
);

function openRoute(path: string): void {
  const route = routes.value.find((item) => item.path === path);
  if (!route) {
    console.error(`[WebLayout] 未找到路由：${path}`);
    return;
  }

  if (!openPages.value.some((page) => page.id === path)) {
    openPages.value = [
      ...openPages.value,
      {
        id: path,
        component: markRaw(defineAsyncComponent(route.component)),
      },
    ];
  }

  activePage.value = path;
}

function activatePage(value: WebLayoutValue): void {
  if (typeof value !== 'string' || !openPages.value.some((page) => page.id === value)) {
    console.error(`[WebLayout] 无法激活未打开的页面：${String(value)}`);
    return;
  }
  activePage.value = value;
}

function closePage(value: WebLayoutValue): void {
  if (typeof value !== 'string') {
    console.error(`[WebLayout] 无效的页面标识：${String(value)}`);
    return;
  }
  if (openPages.value.length <= 1) return;

  const closeIndex = openPages.value.findIndex((page) => page.id === value);
  if (closeIndex === -1) {
    console.error(`[WebLayout] 无法关闭未打开的页面：${value}`);
    return;
  }

  const remainingPages = openPages.value.filter((page) => page.id !== value);
  openPages.value = remainingPages;

  if (activePage.value === value) {
    activePage.value = remainingPages[Math.min(closeIndex, remainingPages.length - 1)]?.id ?? null;
  }
}

async function loadPages(): Promise<void> {
  isLoading.value = true;
  navigationError.value = '';

  try {
    routes.value = await loadRouteDefinitions();
    const initialRoute = routes.value[0];
    if (!initialRoute) {
      throw new Error('No routes were discovered.');
    }
    openRoute(initialRoute.path);
  } catch (cause) {
    navigationError.value = cause instanceof Error ? cause.message : String(cause);
    console.error('[WebLayout] 加载路由失败：', cause);
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  void loadPages();
});
</script>

<template>
  <WebLayoutShell
    :navigation-items="navigationItems"
    :open-pages="pageTabs"
    :active-page="activePage"
    :navigation-label="t('layout.navigation')"
    :toggle-navigation-label="t('layout.toggle_navigation')"
    :pages-label="t('layout.open_pages')"
    :close-label="t('window_controls.close')"
    :workspace-label="t('layout.content')"
    @navigate="openRoute(String($event))"
    @activate-page="activatePage"
    @close-page="closePage"
  >
    <template #sidebar-header>
      <div class="web-layout-brand" :title="t('name')">
        <span class="web-layout-brand__mark" aria-hidden="true">U</span>
        <span class="web-layout-brand__name">{{ t('name') }}</span>
      </div>
    </template>

    <div v-if="isLoading" class="web-layout-status" role="status">{{ t('layout.loading') }}</div>
    <div
      v-else-if="navigationError"
      class="web-layout-status web-layout-status--error"
      role="alert"
    >
      {{ navigationError }}
    </div>
    <div v-else class="web-layout-pages">
      <section
        v-for="page in openPages"
        v-show="page.id === activePage"
        :key="page.id"
        class="web-layout-page"
        :data-page-id="page.id"
        :aria-hidden="page.id === activePage ? undefined : 'true'"
      >
        <component :is="page.component" />
      </section>
    </div>
  </WebLayoutShell>
</template>

<style scoped>
.web-layout-brand {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: var(--space-3);
}

.web-layout-brand__mark {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: var(--font-weight-semibold);
}

.web-layout-brand__name {
  overflow: hidden;
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.web-layout-pages,
.web-layout-page {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.web-layout-page {
  overflow: hidden;
}

.web-layout-status {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: var(--space-6);
  color: var(--color-text-muted);
}

.web-layout-status--error {
  color: var(--color-error);
}
</style>
