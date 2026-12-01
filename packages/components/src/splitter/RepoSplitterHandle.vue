<script setup lang="ts">
import { SplitterResizeHandle } from 'reka-ui';
import { useAttrs } from 'vue';

export interface RepoSplitterHitAreaMargins {
  /** 触控设备的额外命中范围。 */
  coarse: number;
  /** 精细指针设备的额外命中范围。 */
  fine: number;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 手柄的稳定标识。 */
    id?: string;
    /** 是否禁用拖动与键盘调整。 */
    disabled?: boolean;
    /** 可覆盖手柄的指针命中范围。 */
    hitAreaMargins?: RepoSplitterHitAreaMargins;
    /** 手柄的 Tab 顺序。 */
    tabindex?: number;
    /** 动态样式的 CSP nonce。 */
    nonce?: string;
    /** 手柄的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    id: undefined,
    disabled: false,
    hitAreaMargins: undefined,
    tabindex: 0,
    nonce: undefined,
    ariaLabel: '调整面板大小',
  },
);

const emit = defineEmits<{
  dragging: [value: boolean];
}>();

const attrs = useAttrs();
</script>

<template>
  <SplitterResizeHandle
    v-bind="attrs"
    :id="props.id"
    class="repo-splitter__handle"
    :disabled="props.disabled"
    :hit-area-margins="props.hitAreaMargins"
    :tabindex="props.tabindex"
    :nonce="props.nonce"
    :aria-label="props.ariaLabel"
    @dragging="emit('dragging', $event)"
  >
    <span class="repo-splitter__handle-bar" aria-hidden="true"></span>
  </SplitterResizeHandle>
</template>

<style scoped>
.repo-splitter__handle {
  position: relative;
  z-index: 1;
  display: grid;
  flex: 0 0 0.5rem;
  place-items: center;
  outline: none;
  background: var(--color-canvas);
  transition: background-color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-splitter__handle[data-orientation='horizontal'] {
  width: 0.5rem;
  cursor: col-resize;
}

.repo-splitter__handle[data-orientation='vertical'] {
  height: 0.5rem;
  cursor: row-resize;
}

.repo-splitter__handle:hover,
.repo-splitter__handle[data-state='drag'],
.repo-splitter__handle:focus-visible {
  background: var(--color-primary-soft);
}

.repo-splitter__handle:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: -2px;
}

.repo-splitter__handle[data-disabled] {
  cursor: default;
  opacity: 0.5;
}

.repo-splitter__handle-bar {
  display: block;
  border-radius: var(--radius-full);
  background: var(--color-border-strong);
  transition: background-color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-splitter__handle[data-orientation='horizontal'] .repo-splitter__handle-bar {
  width: 2px;
  height: 2rem;
}

.repo-splitter__handle[data-orientation='vertical'] .repo-splitter__handle-bar {
  width: 2rem;
  height: 2px;
}

.repo-splitter__handle:hover .repo-splitter__handle-bar,
.repo-splitter__handle[data-state='drag'] .repo-splitter__handle-bar {
  background: var(--color-primary);
}
</style>
