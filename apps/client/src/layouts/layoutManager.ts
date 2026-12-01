import { STORAGE_KEYS, type TranslationResource } from '@repo/composables';
import { computed, markRaw, readonly, ref, type Component } from 'vue';

import DesktopLayout from './DesktopLayout.vue';
import WebLayout from './WebLayout.vue';

const LAYOUT_IDS = ['desktop', 'web'] as const;

export type LayoutId = (typeof LAYOUT_IDS)[number];

type LayoutLabelKey = `settings.${Extract<
  keyof TranslationResource['translation']['settings'],
  `layout_${string}`
>}`;

export interface LayoutDefinition {
  id: LayoutId;
  labelKey: LayoutLabelKey;
  component: Component;
}

export const layoutDefinitions = [
  {
    id: 'desktop',
    labelKey: 'settings.layout_desktop',
    component: markRaw(DesktopLayout),
  },
  {
    id: 'web',
    labelKey: 'settings.layout_web',
    component: markRaw(WebLayout),
  },
] as const satisfies readonly LayoutDefinition[];

export function isLayoutId(value: string): value is LayoutId {
  return LAYOUT_IDS.some((layoutId) => layoutId === value);
}

function readSavedLayout(): LayoutId {
  if (typeof window === 'undefined') return 'desktop';

  try {
    const savedLayout = window.localStorage.getItem(STORAGE_KEYS.layout);
    return savedLayout && isLayoutId(savedLayout) ? savedLayout : 'desktop';
  } catch (cause) {
    console.warn('[LayoutManager] 读取布局偏好失败，已使用桌面布局：', cause);
    return 'desktop';
  }
}

const selectedLayoutId = ref<LayoutId>(readSavedLayout());
const layoutId = readonly(selectedLayoutId);
const activeLayout = computed(() => {
  const definition = layoutDefinitions.find((layout) => layout.id === layoutId.value);
  if (!definition) {
    throw new Error(`Unknown client layout: ${layoutId.value}`);
  }
  return definition;
});

export function changeLayout(nextLayout: LayoutId): void {
  selectedLayoutId.value = nextLayout;

  try {
    window.localStorage.setItem(STORAGE_KEYS.layout, nextLayout);
  } catch (cause) {
    console.warn('[LayoutManager] 无法持久化布局偏好：', cause);
  }
}

export function useLayoutManager() {
  return {
    activeLayout,
    layoutId,
    layouts: layoutDefinitions,
    changeLayout,
  };
}
