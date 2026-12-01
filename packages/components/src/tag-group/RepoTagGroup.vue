<script setup lang="ts" generic="T extends string | number = string">
import { TagGroupItem, TagGroupItemDelete, TagGroupItemText, TagGroupRoot } from 'reka-ui';
import { computed, useAttrs } from 'vue';

import type { RepoTagGroupItem } from './types';

defineOptions({ inheritAttrs: false });

type TagValue = T | T[] | undefined;

const props = withDefaults(
  defineProps<{
    /** 标签数据。 */
    items: RepoTagGroupItem<T>[];
    /** 受控选择值。 */
    modelValue?: TagValue;
    /** 非受控初始值。 */
    defaultValue?: TagValue;
    /** 选择模式。 */
    selectionMode?: 'none' | 'single' | 'multiple';
    /** 是否禁止清空最后一个选择。 */
    disallowEmptySelection?: boolean;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 键盘导航是否循环。 */
    loop?: boolean;
    /** 是否展示删除按钮并允许 Backspace/Delete 删除。 */
    removable?: boolean;
    /** 标签组无障碍名称。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    selectionMode: 'none',
    disallowEmptySelection: false,
    disabled: false,
    loop: true,
    removable: false,
    ariaLabel: '标签组',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: TagValue];
  remove: [values: T[]];
}>();

const attrs = useAttrs();

function updateModelValue(value: unknown): void {
  if (
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    (Array.isArray(value) &&
      value.every((item) => typeof item === 'string' || typeof item === 'number'))
  ) {
    emit('update:modelValue', value as TagValue);
    return;
  }
  throw new TypeError('RepoTagGroup only supports string and number values.');
}

function removeTags(values: Array<string | number>): void {
  emit('remove', values as T[]);
}

const rootListeners = computed(() => (props.removable ? { remove: removeTags } : {}));
</script>

<template>
  <TagGroupRoot
    v-bind="attrs"
    class="repo-tag-group"
    :aria-label="props.ariaLabel"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :selection-mode="props.selectionMode"
    :disallow-empty-selection="props.disallowEmptySelection"
    :disabled="props.disabled"
    :loop="props.loop"
    v-on="rootListeners"
    @update:model-value="updateModelValue"
  >
    <TagGroupItem
      v-for="item in props.items"
      :key="item.value"
      class="repo-tag-group__item"
      :class="`repo-tag-group__item--${item.tone ?? 'default'}`"
      :value="item.value"
      :disabled="item.disabled"
      :text-value="item.label"
    >
      <slot name="item" :item="item">
        <TagGroupItemText>{{ item.label }}</TagGroupItemText>
      </slot>
      <TagGroupItemDelete
        v-if="props.removable"
        class="repo-tag-group__delete"
        :aria-label="`删除 ${item.label}`"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6M9 3 3 9" /></svg>
      </TagGroupItemDelete>
    </TagGroupItem>
  </TagGroupRoot>
</template>

<style scoped>
.repo-tag-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  outline: 0;
}

.repo-tag-group__item {
  display: inline-flex;
  min-height: 1.75rem;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  outline: 0;
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-size: var(--font-size-xs);
  cursor: default;
  user-select: none;
}

.repo-tag-group__item[data-selected] {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-tag-group__item--success {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-tag-group__item--warning {
  border-color: var(--color-warning-border);
  background: var(--color-warning-soft);
  color: var(--color-warning-hover);
}

.repo-tag-group__item--danger {
  border-color: var(--color-error-border);
  background: var(--color-error-soft);
  color: var(--color-error);
}

.repo-tag-group__item--accent {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-tag-group__item:focus-visible {
  box-shadow: 0 0 0 2px var(--color-focus);
}

.repo-tag-group__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.repo-tag-group__delete {
  display: grid;
  width: 1rem;
  height: 1rem;
  place-items: center;
  margin-right: -0.125rem;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: currentColor;
  cursor: pointer;
  opacity: 0.65;
}

.repo-tag-group__delete:hover {
  background: var(--color-control-hover);
  opacity: 1;
}

.repo-tag-group__delete svg {
  width: 0.625rem;
  height: 0.625rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.5;
}
</style>
