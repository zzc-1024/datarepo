<script setup lang="ts" generic="T extends boolean | string | number = boolean">
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控选中值；可为自定义真/假值或不确定状态。 */
    modelValue?: T | 'indeterminate' | null;
    /** 非受控模式的初始值。 */
    defaultValue?: T | 'indeterminate';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 表单提交时使用的值。 */
    value?: string | number;
    /** 是否为必填字段。 */
    required?: boolean;
    /** 选中时使用的自定义值。 */
    trueValue?: T;
    /** 未选中时使用的自定义值。 */
    falseValue?: T;
    /** 复选框标识。 */
    id?: string;
    /** 可见标签。 */
    label?: string;
    /** 标签下方说明。 */
    description?: string;
    /** 视觉尺寸。 */
    size?: 'sm' | 'md';
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    disabled: false,
    name: undefined,
    value: undefined,
    required: false,
    trueValue: undefined,
    falseValue: undefined,
    id: undefined,
    label: '',
    description: '',
    size: 'md',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: T | 'indeterminate'];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-checkbox-${generatedId}`);
const descriptionId = computed(() => `${fieldId.value}-description`);
</script>

<template>
  <div class="repo-checkbox" :class="`repo-checkbox--${props.size}`">
    <CheckboxRoot
      :id="fieldId"
      v-slot="{ state }"
      v-bind="attrs"
      class="repo-checkbox__control"
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :disabled="props.disabled"
      :name="props.name"
      :value="props.value"
      :required="props.required"
      :true-value="props.trueValue"
      :false-value="props.falseValue"
      :aria-describedby="props.description ? descriptionId : undefined"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <CheckboxIndicator class="repo-checkbox__indicator">
        <svg v-if="state === 'indeterminate'" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 8h8" />
        </svg>
        <svg v-else viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3.5 8 3 3 6-6" />
        </svg>
      </CheckboxIndicator>
    </CheckboxRoot>

    <div v-if="props.label || props.description" class="repo-checkbox__copy">
      <label v-if="props.label" class="repo-checkbox__label" :for="fieldId">
        {{ props.label }}
      </label>
      <p v-if="props.description" :id="descriptionId" class="repo-checkbox__description">
        {{ props.description }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.repo-checkbox {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
}

.repo-checkbox__control {
  display: grid;
  width: 1.125rem;
  height: 1.125rem;
  place-items: center;
  flex: 0 0 auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 0.25rem;
  background: var(--color-surface);
  color: var(--color-on-primary);
  cursor: pointer;
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-checkbox__control[data-state='checked'],
.repo-checkbox__control[data-state='indeterminate'] {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.repo-checkbox__control:hover:not([data-disabled]) {
  border-color: var(--color-primary);
}

.repo-checkbox__control:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-checkbox__control[data-disabled] {
  background: var(--color-surface-muted);
  cursor: not-allowed;
  opacity: 0.55;
}

.repo-checkbox__indicator {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  animation: repo-checkbox-in var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-checkbox__indicator svg {
  width: 0.8125rem;
  height: 0.8125rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.repo-checkbox__copy {
  min-width: 0;
}

.repo-checkbox__label {
  display: block;
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  line-height: 1.25;
  cursor: pointer;
}

.repo-checkbox__description {
  margin: 0.25rem 0 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
  line-height: 1.5;
}

.repo-checkbox--sm .repo-checkbox__control {
  width: 1rem;
  height: 1rem;
}

.repo-checkbox--sm .repo-checkbox__label {
  font-size: var(--font-size-sm);
}

@keyframes repo-checkbox-in {
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo-checkbox__indicator {
    animation: none;
  }
}
</style>
