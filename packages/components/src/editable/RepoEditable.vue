<script setup lang="ts">
import {
  EditableArea,
  EditableCancelTrigger,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableRoot,
  EditableSubmitTrigger,
} from 'reka-ui';
import { computed, useAttrs, useId, useSlots, useTemplateRef } from 'vue';

defineOptions({ inheritAttrs: false });

type EditableState = 'edit' | 'submit' | 'cancel';

const props = withDefaults(
  defineProps<{
    /** 受控值。 */
    modelValue?: string | null;
    /** 非受控模式下的初始值。 */
    defaultValue?: string;
    /** 字段上方的标签。 */
    label?: string;
    /** 字段输入提示。 */
    placeholder?: string | { edit: string; preview: string };
    /** 文字阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 是否只读。 */
    readonly?: boolean;
    /** 进入编辑状态的方式。 */
    activationMode?: 'focus' | 'dblclick' | 'none';
    /** 提交编辑的方式。 */
    submitMode?: 'blur' | 'enter' | 'none' | 'both';
    /** 聚焦后是否全选。 */
    selectOnFocus?: boolean;
    /** 最大字符数。 */
    maxLength?: number;
    /** 是否自动匹配输入内容宽度。 */
    autoResize?: boolean;
    /** 是否初始进入编辑模式。 */
    startWithEditMode?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 是否为必填字段。 */
    required?: boolean;
    /** 字段标识。 */
    id?: string;
    /** 字段输入框的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: '',
    label: '',
    placeholder: '点击编辑',
    dir: undefined,
    disabled: false,
    readonly: false,
    activationMode: 'focus',
    submitMode: 'blur',
    selectOnFocus: true,
    maxLength: undefined,
    autoResize: false,
    startWithEditMode: false,
    name: undefined,
    required: false,
    id: undefined,
    ariaLabel: '可编辑文本',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
  submit: [value: string | null | undefined];
  'update:state': [state: EditableState];
}>();

const attrs = useAttrs();
const slots = useSlots();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-editable-${generatedId}`);
const inputId = computed(() => `${fieldId.value}-input`);
const labelId = computed(() => `${fieldId.value}-label`);
const editableRoot = useTemplateRef<{
  edit: () => void;
  submit: () => void;
  cancel: () => void;
}>('editableRoot');

defineExpose({
  edit: () => editableRoot.value?.edit(),
  submit: () => editableRoot.value?.submit(),
  cancel: () => editableRoot.value?.cancel(),
});
</script>

<template>
  <div v-bind="attrs" class="repo-editable" :class="{ 'repo-editable--disabled': props.disabled }">
    <label v-if="props.label" :id="labelId" class="repo-editable__label" :for="inputId">
      {{ props.label }}
    </label>

    <EditableRoot
      :id="fieldId"
      ref="editableRoot"
      v-slot="{ isEditing, modelValue: currentValue, isEmpty }"
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :placeholder="props.placeholder"
      :dir="props.dir"
      :disabled="props.disabled"
      :readonly="props.readonly"
      :activation-mode="props.activationMode"
      :submit-mode="props.submitMode"
      :select-on-focus="props.selectOnFocus"
      :max-length="props.maxLength"
      :auto-resize="props.autoResize"
      :start-with-edit-mode="props.startWithEditMode"
      :name="props.name"
      :required="props.required"
      class="repo-editable__root"
      @update:model-value="emit('update:modelValue', $event)"
      @submit="emit('submit', $event)"
      @update:state="emit('update:state', $event)"
    >
      <EditableArea class="repo-editable__area">
        <EditablePreview v-if="slots.preview" class="repo-editable__preview">
          <slot name="preview" :model-value="currentValue" :is-empty="isEmpty" />
        </EditablePreview>
        <EditablePreview v-else class="repo-editable__preview" />
        <EditableInput
          :id="inputId"
          class="repo-editable__input"
          :aria-label="props.label ? undefined : props.ariaLabel"
          :aria-labelledby="props.label ? labelId : undefined"
        />
      </EditableArea>

      <div class="repo-editable__actions">
        <EditableEditTrigger as-child>
          <button class="repo-editable__action" type="button" aria-label="编辑">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m3 11-.5 2.5L5 13l7.5-7.5-2-2L3 11ZM9.5 4.5l2 2" />
            </svg>
          </button>
        </EditableEditTrigger>

        <template v-if="isEditing">
          <EditableSubmitTrigger as-child>
            <button
              class="repo-editable__action repo-editable__action--submit"
              type="button"
              aria-label="保存"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.5 8 3 3 6-6" />
              </svg>
            </button>
          </EditableSubmitTrigger>
          <EditableCancelTrigger as-child>
            <button class="repo-editable__action" type="button" aria-label="取消">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m4 4 8 8M12 4l-8 8" />
              </svg>
            </button>
          </EditableCancelTrigger>
        </template>
      </div>
    </EditableRoot>
    <slot name="hint" />
  </div>
</template>

<style scoped>
.repo-editable {
  display: grid;
  gap: var(--space-2);
}

.repo-editable__label {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-editable__root {
  display: flex;
  min-width: 0;
  min-height: 2.5rem;
  align-items: center;
  gap: var(--space-1);
  padding: 0.25rem 0.3125rem 0.25rem 0.625rem;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-editable:not(.repo-editable--disabled) .repo-editable__root:hover {
  background: var(--color-surface-muted);
}

.repo-editable__root:focus-within {
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-editable__area {
  min-width: 0;
  flex: 1;
}

.repo-editable__preview,
.repo-editable__input {
  width: 100%;
  min-width: 0;
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  line-height: 1.5;
}

.repo-editable__preview {
  display: block;
  overflow: hidden;
  padding: 0.25rem 0;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
}

.repo-editable__area[data-placeholder-shown][data-empty] .repo-editable__preview {
  color: var(--color-text-muted);
}

.repo-editable__input {
  padding: 0.25rem 0;
  border: 0;
  outline: 0;
  background: transparent;
}

.repo-editable__input::placeholder {
  color: var(--color-text-muted);
}

.repo-editable__actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.125rem;
}

.repo-editable__action {
  display: grid;
  width: 1.75rem;
  height: 1.75rem;
  place-items: center;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-editable__action:hover {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-editable__action:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 1px;
}

.repo-editable__action--submit {
  color: var(--color-primary);
}

.repo-editable__action svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.repo-editable--disabled {
  opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  .repo-editable__root,
  .repo-editable__action {
    transition: none;
  }
}
</style>
