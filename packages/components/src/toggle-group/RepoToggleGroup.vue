<script setup lang="ts">
import { ToggleGroupItem, ToggleGroupRoot } from 'reka-ui';
import { useAttrs } from 'vue';

export interface RepoToggleGroupItem {
  /** 唯一值。 */
  value: string | number;
  /** 选项文案。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
}

defineOptions({ inheritAttrs: false });

type GroupValue = string | number | Array<string | number> | undefined;

const props = withDefaults(
  defineProps<{
    /** 切换项。 */
    items: RepoToggleGroupItem[];
    /** 受控值。 */
    modelValue?: GroupValue;
    /** 非受控模式的初始值。 */
    defaultValue?: GroupValue;
    /** 单选或多选。 */
    type?: 'single' | 'multiple';
    /** 布局方向。 */
    orientation?: 'horizontal' | 'vertical';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 是否启用方向键循环。 */
    loop?: boolean;
    /** 组的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    type: 'single',
    orientation: 'horizontal',
    disabled: false,
    loop: true,
    ariaLabel: '切换选项',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: GroupValue];
}>();

const attrs = useAttrs();

function updateModelValue(value: unknown): void {
  if (isGroupValue(value)) {
    emit('update:modelValue', value);
    return;
  }
  throw new TypeError('RepoToggleGroup only supports string and number values.');
}

function isGroupValue(value: unknown): value is GroupValue {
  return (
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    (Array.isArray(value) &&
      value.every((item) => typeof item === 'string' || typeof item === 'number'))
  );
}
</script>

<template>
  <ToggleGroupRoot
    v-slot="{ modelValue: currentValue }"
    v-bind="attrs"
    class="repo-toggle-group"
    :type="props.type"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :orientation="props.orientation"
    :disabled="props.disabled"
    :loop="props.loop"
    :aria-label="props.ariaLabel"
    @update:model-value="updateModelValue"
  >
    <ToggleGroupItem
      v-for="item in props.items"
      :key="item.value"
      class="repo-toggle-group__item"
      :value="item.value"
      :disabled="item.disabled"
    >
      <slot
        name="item"
        :item="item"
        :selected="
          currentValue === item.value ||
          (Array.isArray(currentValue) && currentValue.includes(item.value))
        "
      >
        {{ item.label }}
      </slot>
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>

<style scoped>
.repo-toggle-group {
  display: inline-flex;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.repo-toggle-group[data-orientation='vertical'] {
  flex-direction: column;
}

.repo-toggle-group__item {
  display: inline-flex;
  min-width: 2.25rem;
  min-height: 2.25rem;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  padding: 0.5rem 0.75rem;
  border: 0;
  border-right: 1px solid var(--color-border);
  outline: 0;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition:
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-toggle-group[data-orientation='vertical'] .repo-toggle-group__item {
  border-right: 0;
  border-bottom: 1px solid var(--color-border);
}

.repo-toggle-group__item:last-child {
  border-right: 0;
  border-bottom: 0;
}

.repo-toggle-group__item:hover:not([data-disabled]) {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-toggle-group__item[data-state='on'] {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.repo-toggle-group__item:focus-visible {
  position: relative;
  z-index: 1;
  box-shadow: inset 0 0 0 2px var(--color-focus);
}

.repo-toggle-group__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.45;
}
</style>
