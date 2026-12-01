<script setup lang="ts">
import { SplitterPanel } from 'reka-ui';
import { useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 面板的稳定标识。 */
    id?: string;
    /** 初始尺寸。 */
    defaultSize?: number;
    /** 最小尺寸。 */
    minSize?: number;
    /** 最大尺寸。 */
    maxSize?: number;
    /** 折叠后的尺寸。 */
    collapsedSize?: number;
    /** 是否可折叠。 */
    collapsible?: boolean;
    /** 条件渲染时的稳定顺序。 */
    order?: number;
    /** 尺寸单位。 */
    sizeUnit?: '%' | 'px';
  }>(),
  {
    id: undefined,
    defaultSize: undefined,
    minSize: 10,
    maxSize: 100,
    collapsedSize: undefined,
    collapsible: false,
    order: undefined,
    sizeUnit: '%',
  },
);

const emit = defineEmits<{
  collapse: [];
  expand: [];
  resize: [size: number, previousSize: number | undefined];
}>();

const attrs = useAttrs();
</script>

<template>
  <SplitterPanel
    :id="props.id"
    v-slot="{ isCollapsed, isExpanded, collapse, expand, resize }"
    v-bind="attrs"
    class="repo-splitter__panel"
    :default-size="props.defaultSize"
    :min-size="props.minSize"
    :max-size="props.maxSize"
    :collapsed-size="props.collapsedSize"
    :collapsible="props.collapsible"
    :order="props.order"
    :size-unit="props.sizeUnit"
    @collapse="emit('collapse')"
    @expand="emit('expand')"
    @resize="(size, previousSize) => emit('resize', size, previousSize)"
  >
    <slot
      :is-collapsed="isCollapsed"
      :is-expanded="isExpanded"
      :collapse="collapse"
      :expand="expand"
      :resize="resize"
    />
  </SplitterPanel>
</template>

<style scoped>
.repo-splitter__panel {
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--color-surface);
}
</style>
