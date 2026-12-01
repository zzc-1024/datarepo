<script setup lang="ts" generic="T extends string | number = string">
import {
  ComboboxAnchor,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxTrigger,
  ComboboxViewport,
} from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

import type { RepoComboboxOption } from './types';

defineOptions({ inheritAttrs: false });

type ComboboxValue = T | T[] | undefined;

const props = withDefaults(
  defineProps<{
    /** 选项列表。 */
    items: RepoComboboxOption<T>[];
    /** 受控选中值。 */
    modelValue?: ComboboxValue;
    /** 非受控初始值。 */
    defaultValue?: ComboboxValue;
    /** 是否允许多选。 */
    multiple?: boolean;
    /** 可见标签。 */
    label?: string;
    /** 输入占位符。 */
    placeholder?: string;
    /** 空结果提示。 */
    emptyText?: string;
    /** 受控打开状态。 */
    open?: boolean;
    /** 非受控初始打开状态。 */
    defaultOpen?: boolean;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 输入聚焦时是否自动打开。 */
    openOnFocus?: boolean;
    /** 点击输入时是否打开。 */
    openOnClick?: boolean;
    /** 是否保留搜索词。 */
    resetSearchTermOnSelect?: boolean;
    /** 选择项时是否覆盖默认过滤。 */
    ignoreFilter?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 字段标识。 */
    id?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    multiple: false,
    label: '',
    placeholder: '搜索并选择',
    emptyText: '没有匹配结果',
    open: undefined,
    defaultOpen: false,
    disabled: false,
    openOnFocus: false,
    openOnClick: false,
    resetSearchTermOnSelect: true,
    ignoreFilter: false,
    name: undefined,
    required: false,
    id: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: ComboboxValue];
  'update:open': [value: boolean];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-combobox-${generatedId}`);
const labelId = computed(() => `${fieldId.value}-label`);
const groupedItems = computed(() => {
  const groups = new Map<string | undefined, RepoComboboxOption<T>[]>();
  for (const item of props.items) {
    const entries = groups.get(item.group) ?? [];
    entries.push(item);
    groups.set(item.group, entries);
  }
  return [...groups].map(([group, entries]) => ({ group, entries }));
});

function displayValue(value: T | undefined): string {
  if (value === undefined) return '';
  return props.items.find((item) => item.value === value)?.label ?? String(value);
}

function updateModelValue(value: unknown): void {
  if (
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    (Array.isArray(value) &&
      value.every((item) => typeof item === 'string' || typeof item === 'number'))
  ) {
    emit('update:modelValue', value as ComboboxValue);
    return;
  }
  throw new TypeError('RepoCombobox only supports string and number values.');
}
</script>

<template>
  <div class="repo-combobox-field">
    <label v-if="props.label" :id="labelId" class="repo-combobox__label" :for="fieldId">
      {{ props.label }}
    </label>
    <ComboboxRoot
      v-bind="attrs"
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :multiple="props.multiple"
      :open="props.open"
      :default-open="props.defaultOpen"
      :disabled="props.disabled"
      :open-on-focus="props.openOnFocus"
      :open-on-click="props.openOnClick"
      :reset-search-term-on-select="props.resetSearchTermOnSelect"
      :ignore-filter="props.ignoreFilter"
      :name="props.name"
      :required="props.required"
      @update:model-value="updateModelValue"
      @update:open="emit('update:open', $event)"
    >
      <ComboboxAnchor class="repo-combobox__anchor">
        <ComboboxInput
          :id="fieldId"
          class="repo-combobox__input"
          :placeholder="props.placeholder"
          :display-value="displayValue"
          :aria-label="props.label ? undefined : '搜索选项'"
          :aria-labelledby="props.label ? labelId : undefined"
        />
        <ComboboxTrigger class="repo-combobox__trigger" aria-label="打开选项">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
        </ComboboxTrigger>
      </ComboboxAnchor>

      <ComboboxPortal>
        <ComboboxContent
          class="repo-combobox__content"
          position="popper"
          :side-offset="6"
          :collision-padding="8"
          loop
        >
          <ComboboxViewport class="repo-combobox__viewport">
            <ComboboxEmpty class="repo-combobox__empty">{{ props.emptyText }}</ComboboxEmpty>
            <template v-for="section in groupedItems" :key="section.group ?? '__plain__'">
              <ComboboxGroup v-if="section.group" class="repo-combobox__group">
                <ComboboxLabel class="repo-combobox__group-label">
                  {{ section.group }}
                </ComboboxLabel>
                <ComboboxItem
                  v-for="item in section.entries"
                  :key="item.value"
                  class="repo-combobox__item"
                  :value="item.value"
                  :disabled="item.disabled"
                  :text-value="item.label"
                >
                  <ComboboxItemIndicator class="repo-combobox__indicator">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </ComboboxItemIndicator>
                  <slot name="item" :item="item">
                    <span>
                      <strong>{{ item.label }}</strong>
                      <small v-if="item.description">{{ item.description }}</small>
                    </span>
                  </slot>
                </ComboboxItem>
              </ComboboxGroup>
              <template v-else>
                <ComboboxItem
                  v-for="item in section.entries"
                  :key="item.value"
                  class="repo-combobox__item"
                  :value="item.value"
                  :disabled="item.disabled"
                  :text-value="item.label"
                >
                  <ComboboxItemIndicator class="repo-combobox__indicator">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </ComboboxItemIndicator>
                  <slot name="item" :item="item">
                    <span>
                      <strong>{{ item.label }}</strong>
                      <small v-if="item.description">{{ item.description }}</small>
                    </span>
                  </slot>
                </ComboboxItem>
              </template>
            </template>
          </ComboboxViewport>
        </ComboboxContent>
      </ComboboxPortal>
    </ComboboxRoot>
  </div>
</template>

<style>
.repo-combobox__label {
  display: block;
  margin-bottom: var(--space-2);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-combobox__anchor {
  display: flex;
  min-height: 2.5rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-combobox__anchor:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-combobox__input {
  width: 100%;
  min-width: 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
}

.repo-combobox__input::placeholder {
  color: var(--color-text-muted);
}

.repo-combobox__trigger {
  display: grid;
  width: 2.5rem;
  place-items: center;
  flex: 0 0 auto;
  border: 0;
  border-left: 1px solid var(--color-border);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}

.repo-combobox__trigger:hover {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-combobox__trigger svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.repo-combobox__content {
  z-index: 1100;
  width: var(--reka-combobox-trigger-width);
  min-width: 14rem;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: 0;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-popover);
}

.repo-combobox__viewport {
  max-height: min(20rem, var(--reka-combobox-content-available-height));
  overflow-y: auto;
  padding: var(--space-1);
}

.repo-combobox__item {
  display: flex;
  min-height: 2.5rem;
  align-items: center;
  gap: var(--space-2);
  padding: 0.5rem 0.625rem;
  border-radius: var(--radius-sm);
  outline: 0;
  color: var(--color-text-primary);
  cursor: default;
  user-select: none;
}

.repo-combobox__item[data-highlighted] {
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.repo-combobox__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.45;
}

.repo-combobox__item > span {
  min-width: 0;
}

.repo-combobox__item strong,
.repo-combobox__item small {
  display: block;
}

.repo-combobox__item strong {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-combobox__item small {
  margin-top: 0.125rem;
  color: var(--color-text-muted);
  font-size: 0.6875rem;
}

.repo-combobox__indicator {
  display: grid;
  width: 1rem;
  height: 1rem;
  place-items: center;
  flex: 0 0 auto;
  color: var(--color-primary);
}

.repo-combobox__indicator svg {
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.repo-combobox__group-label {
  padding: 0.5rem 0.625rem 0.25rem;
  color: var(--color-text-muted);
  font-size: 0.6875rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.repo-combobox__empty {
  padding: 1rem;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  text-align: center;
}
</style>
