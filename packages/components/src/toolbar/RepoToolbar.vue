<script setup lang="ts">
import {
  ToolbarButton,
  ToolbarLink,
  ToolbarRoot,
  ToolbarSeparator,
  ToolbarToggleGroup,
  ToolbarToggleItem,
} from 'reka-ui';
import { useAttrs, useSlots } from 'vue';

import type { RepoToolbarActionItem, RepoToolbarItem, RepoToolbarToggleGroupItem } from './types';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 工具项列表。 */
    items: RepoToolbarItem[];
    /** 工具栏方向。 */
    orientation?: 'horizontal' | 'vertical';
    /** 阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 键盘导航是否循环。 */
    loop?: boolean;
    /** 工具栏无障碍名称。 */
    ariaLabel?: string;
  }>(),
  {
    orientation: 'horizontal',
    dir: undefined,
    loop: true,
    ariaLabel: '工具栏',
  },
);

const emit = defineEmits<{
  action: [item: RepoToolbarActionItem, event: Event];
  'update:toggle': [group: RepoToolbarToggleGroupItem, value: string | string[] | undefined];
}>();

const attrs = useAttrs();
const slots = useSlots();

function updateToggleGroup(group: RepoToolbarToggleGroupItem, value: unknown): void {
  if (
    value === undefined ||
    typeof value === 'string' ||
    (Array.isArray(value) && value.every((item) => typeof item === 'string'))
  ) {
    emit('update:toggle', group, value);
    return;
  }
  throw new TypeError('RepoToolbar toggle groups only support string values.');
}
</script>

<template>
  <ToolbarRoot
    v-bind="attrs"
    class="repo-toolbar"
    :orientation="props.orientation"
    :dir="props.dir"
    :loop="props.loop"
    :aria-label="props.ariaLabel"
  >
    <template v-for="item in props.items" :key="item.id">
      <ToolbarSeparator v-if="item.type === 'separator'" class="repo-toolbar__separator" />
      <ToolbarLink
        v-else-if="item.type === 'link'"
        class="repo-toolbar__control"
        :href="item.href"
        :target="item.target"
        :rel="item.rel"
        :aria-label="item.label"
        @click="emit('action', item, $event)"
      >
        <slot v-if="slots.item" name="item" :item="item" />
        <template v-else>{{ item.label }}</template>
      </ToolbarLink>
      <ToolbarButton
        v-else-if="item.type === 'button'"
        class="repo-toolbar__control"
        :class="{ 'repo-toolbar__control--accent': item.accent }"
        :disabled="item.disabled"
        :aria-label="item.label"
        @click="emit('action', item, $event)"
      >
        <slot v-if="slots.item" name="item" :item="item" />
        <template v-else>{{ item.label }}</template>
      </ToolbarButton>
      <ToolbarToggleGroup
        v-else
        class="repo-toolbar__toggle-group"
        :type="item.mode ?? 'single'"
        :model-value="item.value"
        :disabled="item.disabled"
        :orientation="props.orientation"
        @update:model-value="updateToggleGroup(item, $event)"
      >
        <ToolbarToggleItem
          v-for="toggle in item.items"
          :key="toggle.value"
          class="repo-toolbar__toggle"
          :value="toggle.value"
          :disabled="toggle.disabled"
          :aria-label="toggle.label"
        >
          <slot v-if="slots.item" name="item" :item="toggle" :group="item" />
          <template v-else>{{ toggle.label }}</template>
        </ToolbarToggleItem>
      </ToolbarToggleGroup>
    </template>
  </ToolbarRoot>
</template>

<style scoped>
.repo-toolbar {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-toolbar);
}

.repo-toolbar[data-orientation='vertical'] {
  flex-direction: column;
}

.repo-toolbar__control,
.repo-toolbar__toggle {
  display: inline-flex;
  min-width: 2rem;
  min-height: 2rem;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  padding: 0.4375rem 0.625rem;
  border: 0;
  border-radius: var(--radius-sm);
  outline: 0;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition:
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-toolbar__control:hover:not([data-disabled]),
.repo-toolbar__toggle:hover:not([data-disabled]) {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-toolbar__control--accent {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.repo-toolbar__control--accent:hover:not([data-disabled]) {
  background: var(--color-primary-hover);
  color: var(--color-on-primary);
}

.repo-toolbar__control:focus-visible,
.repo-toolbar__toggle:focus-visible {
  box-shadow: inset 0 0 0 2px var(--color-focus);
}

.repo-toolbar__control[data-disabled],
.repo-toolbar__toggle[data-disabled] {
  cursor: not-allowed;
  opacity: 0.45;
}

.repo-toolbar__separator {
  width: 1px;
  height: 1.5rem;
  margin-inline: var(--space-1);
  background: var(--color-border);
}

.repo-toolbar[data-orientation='vertical'] .repo-toolbar__separator {
  width: 1.5rem;
  height: 1px;
  margin-block: var(--space-1);
  margin-inline: 0;
}

.repo-toolbar__toggle-group {
  display: inline-flex;
  gap: 2px;
}

.repo-toolbar[data-orientation='vertical'] .repo-toolbar__toggle-group {
  flex-direction: column;
}

.repo-toolbar__toggle[data-state='on'] {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}
</style>
