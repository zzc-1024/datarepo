<script setup lang="ts">
import { Toggle } from 'reka-ui';
import { computed, useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控按压状态。 */
    modelValue?: boolean | null;
    /** 非受控模式的初始按压状态。 */
    defaultValue?: boolean;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 无障碍标签。 */
    ariaLabel?: string;
    /** 视觉尺寸。 */
    size?: 'sm' | 'md';
    /** 激活态语义。 */
    variant?: 'default' | 'soft';
  }>(),
  {
    modelValue: undefined,
    defaultValue: false,
    disabled: false,
    ariaLabel: undefined,
    size: 'md',
    variant: 'default',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const attrs = useAttrs();
const accessibleLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel;
  return typeof attrs['aria-label'] === 'string' ? attrs['aria-label'] : '切换按钮';
});
</script>

<template>
  <Toggle
    v-slot="{ pressed }"
    v-bind="attrs"
    class="repo-toggle"
    :class="[`repo-toggle--${props.size}`, `repo-toggle--${props.variant}`]"
    :aria-label="accessibleLabel"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :disabled="props.disabled"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <slot :pressed="pressed" />
  </Toggle>
</template>

<style scoped>
.repo-toggle {
  display: inline-flex;
  min-width: 2.25rem;
  min-height: 2.25rem;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 0.5rem 0.625rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-toggle:hover:not([data-disabled]) {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-toggle[data-state='on'] {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.repo-toggle--soft[data-state='on'] {
  border-color: transparent;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-toggle:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-toggle[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.repo-toggle--sm {
  min-width: 1.875rem;
  min-height: 1.875rem;
  padding: 0.375rem 0.5rem;
  font-size: var(--font-size-xs);
}
</style>
