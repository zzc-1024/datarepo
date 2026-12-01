<script setup lang="ts">
import { SplitterGroup } from 'reka-ui';
import { useAttrs } from 'vue';

export interface RepoSplitterStorage {
  /** 读取已保存的布局。 */
  getItem: (name: string) => string | null;
  /** 保存当前布局。 */
  setItem: (name: string, value: string) => void;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 分栏组的稳定标识。 */
    id?: string | null;
    /** 面板排列方向。 */
    direction: 'horizontal' | 'vertical';
    /** 自动保存布局使用的唯一标识。 */
    autoSaveId?: string | null;
    /** 键盘调整时每次改变的百分比。 */
    keyboardResizeBy?: number;
    /** 自定义布局存储。 */
    storage?: RepoSplitterStorage;
  }>(),
  {
    id: undefined,
    autoSaveId: null,
    keyboardResizeBy: 10,
    storage: undefined,
  },
);

const emit = defineEmits<{
  layout: [value: number[]];
}>();

const attrs = useAttrs();
</script>

<template>
  <SplitterGroup
    :id="props.id"
    v-slot="{ layout }"
    v-bind="attrs"
    class="repo-splitter"
    :direction="props.direction"
    :auto-save-id="props.autoSaveId"
    :keyboard-resize-by="props.keyboardResizeBy"
    :storage="props.storage"
    @layout="emit('layout', $event)"
  >
    <slot :layout="layout" />
  </SplitterGroup>
</template>

<style scoped>
.repo-splitter {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.repo-splitter[data-orientation='horizontal'] {
  flex-direction: row;
}

.repo-splitter[data-orientation='vertical'] {
  flex-direction: column;
}
</style>
