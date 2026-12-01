<script setup lang="ts">
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui';
import { useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控值；多个值表示区间滑块。 */
    modelValue?: number[] | null;
    /** 非受控初始值。 */
    defaultValue?: number[];
    /** 是否禁用。 */
    disabled?: boolean;
    /** 滑块方向。 */
    orientation?: 'horizontal' | 'vertical';
    /** 阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 是否反向显示。 */
    inverted?: boolean;
    /** 最小值。 */
    min?: number;
    /** 最大值。 */
    max?: number;
    /** 调整步长。 */
    step?: number;
    /** 多滑块之间的最小步数。 */
    minStepsBetweenThumbs?: number;
    /** 滑块在轨道内或允许溢出。 */
    thumbAlignment?: 'contain' | 'overflow';
    /** 表单字段名。 */
    name?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 单个或全部滑块的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: () => [0],
    disabled: false,
    orientation: 'horizontal',
    dir: undefined,
    inverted: false,
    min: 0,
    max: 100,
    step: 1,
    minStepsBetweenThumbs: 0,
    thumbAlignment: 'contain',
    name: undefined,
    required: false,
    ariaLabel: '数值调节',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: number[] | undefined];
  valueCommit: [value: number[]];
}>();

const attrs = useAttrs();
</script>

<template>
  <SliderRoot
    v-slot="{ modelValue: currentValue }"
    v-bind="attrs"
    class="repo-slider"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :disabled="props.disabled"
    :orientation="props.orientation"
    :dir="props.dir"
    :inverted="props.inverted"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :min-steps-between-thumbs="props.minStepsBetweenThumbs"
    :thumb-alignment="props.thumbAlignment"
    :name="props.name"
    :required="props.required"
    @update:model-value="emit('update:modelValue', $event)"
    @value-commit="emit('valueCommit', $event)"
  >
    <SliderTrack class="repo-slider__track">
      <SliderRange class="repo-slider__range" />
    </SliderTrack>
    <SliderThumb
      v-for="(_, index) in currentValue ?? props.defaultValue"
      :key="index"
      class="repo-slider__thumb"
      :aria-label="`${props.ariaLabel}${(currentValue?.length ?? props.defaultValue.length) > 1 ? ` ${index + 1}` : ''}`"
    />
  </SliderRoot>
</template>

<style scoped>
.repo-slider {
  position: relative;
  display: flex;
  width: 100%;
  align-items: center;
  touch-action: none;
  user-select: none;
}

.repo-slider[data-orientation='vertical'] {
  width: 1.25rem;
  height: 100%;
  flex-direction: column;
}

.repo-slider__track {
  position: relative;
  height: 0.3125rem;
  flex-grow: 1;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--color-border);
}

.repo-slider[data-orientation='vertical'] .repo-slider__track {
  width: 0.3125rem;
  height: 100%;
}

.repo-slider__range {
  position: absolute;
  height: 100%;
  border-radius: inherit;
  background: var(--color-primary);
}

.repo-slider[data-orientation='vertical'] .repo-slider__range {
  width: 100%;
}

.repo-slider__thumb {
  display: block;
  width: 1.125rem;
  height: 1.125rem;
  border: 2px solid var(--color-primary);
  border-radius: 50%;
  background: var(--color-surface);
  box-shadow: var(--shadow-control);
  cursor: grab;
  transition:
    box-shadow var(--duration-fast, 120ms) var(--ease-standard, ease),
    transform var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-slider__thumb:hover {
  transform: scale(1.06);
}

.repo-slider__thumb:active {
  cursor: grabbing;
}

.repo-slider__thumb:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 3px;
}

.repo-slider[data-disabled] .repo-slider__track {
  background: var(--color-surface-muted);
}

.repo-slider[data-disabled] .repo-slider__range {
  background: var(--color-border-strong);
}

.repo-slider[data-disabled] .repo-slider__thumb {
  border-color: var(--color-border-strong);
  cursor: not-allowed;
  opacity: 0.65;
}

@media (prefers-reduced-motion: reduce) {
  .repo-slider__thumb {
    transition: none;
  }
}
</style>
