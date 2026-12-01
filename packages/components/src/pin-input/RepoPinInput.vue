<script setup lang="ts">
import { PinInputInput, PinInputRoot } from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });

export type RepoPinInputValue = string[] | Array<number | undefined>;

const props = withDefaults(
  defineProps<{
    /** 受控验证码。 */
    modelValue?: RepoPinInputValue | null;
    /** 非受控初始验证码。 */
    defaultValue?: RepoPinInputValue;
    /** 输入位数。 */
    length?: number;
    /** 可见标签。 */
    label?: string;
    /** 空位占位符。 */
    placeholder?: string;
    /** 是否以密码圆点遮罩。 */
    mask?: boolean;
    /** 是否启用短信验证码自动识别。 */
    otp?: boolean;
    /** 文本或数字输入。 */
    type?: 'text' | 'number';
    /** 阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 字段标识。 */
    id?: string;
    /** 在指定索引后显示视觉分隔线。 */
    separatorsAfter?: number[];
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    length: 6,
    label: '',
    placeholder: '',
    mask: false,
    otp: false,
    type: 'text',
    dir: undefined,
    disabled: false,
    name: undefined,
    required: false,
    id: undefined,
    separatorsAfter: () => [],
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: RepoPinInputValue];
  complete: [value: RepoPinInputValue];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-pin-${generatedId}`);
const labelId = computed(() => `${fieldId.value}-label`);
const numericModelValue = computed(() =>
  isNumericPinValue(props.modelValue) ? props.modelValue : undefined,
);
const textModelValue = computed(() =>
  isTextPinValue(props.modelValue) ? props.modelValue : undefined,
);
const numericDefaultValue = computed(() =>
  isNumericPinValue(props.defaultValue) ? props.defaultValue : undefined,
);
const textDefaultValue = computed(() =>
  isTextPinValue(props.defaultValue) ? props.defaultValue : undefined,
);

function isTextPinValue(value: RepoPinInputValue | null | undefined): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isNumericPinValue(
  value: RepoPinInputValue | null | undefined,
): value is Array<number | undefined> {
  return (
    Array.isArray(value) && value.every((item) => item === undefined || typeof item === 'number')
  );
}
</script>

<template>
  <div class="repo-pin-input">
    <span v-if="props.label" :id="labelId" class="repo-pin-input__label">{{ props.label }}</span>
    <PinInputRoot
      v-if="props.type === 'number'"
      v-bind="attrs"
      :id="fieldId"
      class="repo-pin-input__root"
      :model-value="numericModelValue"
      :default-value="numericDefaultValue"
      :placeholder="props.placeholder"
      :mask="props.mask"
      :otp="props.otp"
      type="number"
      :dir="props.dir"
      :disabled="props.disabled"
      :name="props.name"
      :required="props.required"
      :aria-labelledby="props.label ? labelId : undefined"
      @update:model-value="emit('update:modelValue', $event)"
      @complete="emit('complete', $event)"
    >
      <template v-for="index in props.length" :key="index">
        <PinInputInput
          class="repo-pin-input__cell"
          :index="index - 1"
          :aria-label="`${props.label || '验证码'}第 ${index} 位`"
        />
        <span
          v-if="props.separatorsAfter.includes(index)"
          class="repo-pin-input__separator"
          aria-hidden="true"
        ></span>
      </template>
    </PinInputRoot>
    <PinInputRoot
      v-else
      v-bind="attrs"
      :id="fieldId"
      class="repo-pin-input__root"
      :model-value="textModelValue"
      :default-value="textDefaultValue"
      :placeholder="props.placeholder"
      :mask="props.mask"
      :otp="props.otp"
      type="text"
      :dir="props.dir"
      :disabled="props.disabled"
      :name="props.name"
      :required="props.required"
      :aria-labelledby="props.label ? labelId : undefined"
      @update:model-value="emit('update:modelValue', $event)"
      @complete="emit('complete', $event)"
    >
      <template v-for="index in props.length" :key="index">
        <PinInputInput
          class="repo-pin-input__cell"
          :index="index - 1"
          :aria-label="`${props.label || '验证码'}第 ${index} 位`"
        />
        <span
          v-if="props.separatorsAfter.includes(index)"
          class="repo-pin-input__separator"
          aria-hidden="true"
        ></span>
      </template>
    </PinInputRoot>
  </div>
</template>

<style scoped>
.repo-pin-input {
  display: grid;
  gap: var(--space-3);
}

.repo-pin-input__label {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-pin-input__root {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.repo-pin-input__cell {
  width: 2.75rem;
  height: 3rem;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  outline: 0;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: 1.125rem;
  font-weight: var(--font-weight-semibold);
  text-align: center;
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-pin-input__cell:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-pin-input__root[data-complete] .repo-pin-input__cell {
  border-color: color-mix(in srgb, var(--color-primary) 55%, var(--color-border));
}

.repo-pin-input__cell[data-disabled] {
  background: var(--color-surface-muted);
  cursor: not-allowed;
  opacity: 0.6;
}

.repo-pin-input__separator {
  width: 0.75rem;
  height: 1px;
  background: var(--color-border-strong);
}

@media (max-width: 480px) {
  .repo-pin-input__root {
    gap: 0.375rem;
  }

  .repo-pin-input__cell {
    width: 2.375rem;
    height: 2.75rem;
  }
}
</style>
