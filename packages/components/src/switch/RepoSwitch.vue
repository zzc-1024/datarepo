<script setup lang="ts" generic="T extends boolean | string | number = boolean">
import { SwitchRoot, SwitchThumb } from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控开关值。 */
    modelValue?: T | null;
    /** 非受控模式的初始值。 */
    defaultValue?: T;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 表单提交值。 */
    value?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 打开时使用的自定义值。 */
    trueValue?: T;
    /** 关闭时使用的自定义值。 */
    falseValue?: T;
    /** 开关标识。 */
    id?: string;
    /** 可见标签。 */
    label?: string;
    /** 标签说明。 */
    description?: string;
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
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: T];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-switch-${generatedId}`);
const descriptionId = computed(() => `${fieldId.value}-description`);
</script>

<template>
  <div class="repo-switch">
    <div v-if="props.label || props.description" class="repo-switch__copy">
      <label v-if="props.label" class="repo-switch__label" :for="fieldId">
        {{ props.label }}
      </label>
      <p v-if="props.description" :id="descriptionId" class="repo-switch__description">
        {{ props.description }}
      </p>
    </div>

    <SwitchRoot
      :id="fieldId"
      v-slot="{ checked }"
      v-bind="attrs"
      class="repo-switch__control"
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
      <SwitchThumb class="repo-switch__thumb">
        <svg v-if="checked" viewBox="0 0 12 12" aria-hidden="true">
          <path d="m2.5 6 2.2 2.2 4.8-4.8" />
        </svg>
      </SwitchThumb>
    </SwitchRoot>
  </div>
</template>

<style scoped>
.repo-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.repo-switch__copy {
  min-width: 0;
}

.repo-switch__label {
  display: block;
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.repo-switch__description {
  max-width: 34rem;
  margin: 0.25rem 0 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
  line-height: 1.5;
}

.repo-switch__control {
  position: relative;
  display: inline-flex;
  width: 2.5rem;
  height: 1.375rem;
  align-items: center;
  flex: 0 0 auto;
  padding: 2px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--color-border-strong);
  cursor: pointer;
  transition:
    background-color var(--duration-normal, 180ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-switch__control[data-state='checked'] {
  background: var(--color-primary);
}

.repo-switch__control:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-switch__control[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.repo-switch__thumb {
  display: grid;
  width: 1.125rem;
  height: 1.125rem;
  place-items: center;
  border-radius: var(--radius-full);
  background: var(--color-surface);
  box-shadow: var(--shadow-control);
  color: var(--color-primary);
  transform: translateX(0);
  transition: transform var(--duration-normal, 180ms) var(--ease-standard, ease);
}

.repo-switch__control[data-state='checked'] .repo-switch__thumb {
  transform: translateX(1.125rem);
}

.repo-switch__thumb svg {
  width: 0.6875rem;
  height: 0.6875rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

@media (prefers-reduced-motion: reduce) {
  .repo-switch__control,
  .repo-switch__thumb {
    transition: none;
  }
}
</style>
