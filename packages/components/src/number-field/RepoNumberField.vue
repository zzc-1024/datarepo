<script setup lang="ts">
import {
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
} from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控数值。 */
    modelValue?: number | null;
    /** 非受控初始值。 */
    defaultValue?: number;
    /** 字段标签。 */
    label?: string;
    /** 最小值。 */
    min?: number;
    /** 最大值。 */
    max?: number;
    /** 步长。 */
    step?: number;
    /** 是否吸附到最近的步进值。 */
    stepSnapping?: boolean;
    /** 是否允许暂存无效范围值。 */
    allowInvalid?: boolean;
    /** 值变化后是否聚焦输入框。 */
    focusOnChange?: boolean;
    /** 空字段第一次调整时使用的值。 */
    startingValue?: number;
    /** Intl.NumberFormat 格式化选项。 */
    formatOptions?: Intl.NumberFormatOptions;
    /** 数字格式语言环境。 */
    locale?: string;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 是否只读。 */
    readonly?: boolean;
    /** 是否禁止鼠标滚轮改变值。 */
    disableWheelChange?: boolean;
    /** 是否反转滚轮方向。 */
    invertWheelChange?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 字段标识。 */
    id?: string;
    /** 输入框无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    label: '',
    min: undefined,
    max: undefined,
    step: 1,
    stepSnapping: true,
    allowInvalid: false,
    focusOnChange: true,
    startingValue: undefined,
    formatOptions: undefined,
    locale: undefined,
    disabled: false,
    readonly: false,
    disableWheelChange: false,
    invertWheelChange: false,
    name: undefined,
    required: false,
    id: undefined,
    ariaLabel: '数字输入',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: number | undefined];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-number-${generatedId}`);
const labelId = computed(() => `${fieldId.value}-label`);
</script>

<template>
  <div class="repo-number-field">
    <label v-if="props.label" :id="labelId" class="repo-number-field__label" :for="fieldId">
      {{ props.label }}
    </label>
    <NumberFieldRoot
      :id="fieldId"
      v-slot="{ modelValue: currentValue }"
      v-bind="attrs"
      class="repo-number-field__root"
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :step-snapping="props.stepSnapping"
      :allow-invalid="props.allowInvalid"
      :focus-on-change="props.focusOnChange"
      :starting-value="props.startingValue"
      :format-options="props.formatOptions"
      :locale="props.locale"
      :disabled="props.disabled"
      :readonly="props.readonly"
      :disable-wheel-change="props.disableWheelChange"
      :invert-wheel-change="props.invertWheelChange"
      :name="props.name"
      :required="props.required"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <NumberFieldDecrement class="repo-number-field__step" aria-label="减少">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8" /></svg>
      </NumberFieldDecrement>
      <NumberFieldInput
        class="repo-number-field__input"
        :aria-label="props.label ? undefined : props.ariaLabel"
        :aria-labelledby="props.label ? labelId : undefined"
      />
      <NumberFieldIncrement class="repo-number-field__step" aria-label="增加">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4v8M4 8h8" /></svg>
      </NumberFieldIncrement>
      <slot :value="currentValue" />
    </NumberFieldRoot>
  </div>
</template>

<style scoped>
.repo-number-field {
  display: grid;
  gap: var(--space-2);
}

.repo-number-field__label {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-number-field__root {
  display: grid;
  grid-template-columns: 2.25rem minmax(5rem, 1fr) 2.25rem;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-number-field__root:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-number-field__root[data-disabled] {
  background: var(--color-surface-muted);
  opacity: 0.6;
}

.repo-number-field__step {
  display: grid;
  height: 2.5rem;
  place-items: center;
  border: 0;
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.repo-number-field__step:first-child {
  border-right: 1px solid var(--color-border);
}

.repo-number-field__step:last-of-type {
  border-left: 1px solid var(--color-border);
}

.repo-number-field__step:hover:not([data-disabled]) {
  background: var(--color-control-hover);
  color: var(--color-primary);
}

.repo-number-field__step:focus-visible {
  position: relative;
  z-index: 1;
  outline: 2px solid var(--color-focus);
  outline-offset: -2px;
}

.repo-number-field__step[data-disabled] {
  cursor: not-allowed;
  opacity: 0.4;
}

.repo-number-field__step svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.5;
}

.repo-number-field__input {
  width: 100%;
  min-width: 0;
  height: 2.5rem;
  padding: 0 0.625rem;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  font-variant-numeric: tabular-nums;
  text-align: center;
}
</style>
