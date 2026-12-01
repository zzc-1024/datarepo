<script setup lang="ts">
import {
  RepoToolbar,
  type RepoToolbarActionItem,
  type RepoToolbarItem,
  type RepoToolbarToggleGroupItem,
} from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoToolbarEditorExample' });

const align = ref<string | string[] | undefined>('left');
const emphasis = ref<string | string[] | undefined>(['bold']);
const status = ref('工具栏就绪');

const items = computed<RepoToolbarItem[]>(() => [
  { type: 'button', id: 'undo', label: '撤销' },
  { type: 'button', id: 'redo', label: '重做', disabled: true },
  { type: 'separator', id: 'separator-1' },
  {
    type: 'toggle-group',
    id: 'emphasis',
    mode: 'multiple',
    value: emphasis.value,
    items: [
      { value: 'bold', label: '粗体' },
      { value: 'italic', label: '斜体' },
      { value: 'underline', label: '下划线' },
    ],
  },
  { type: 'separator', id: 'separator-2' },
  {
    type: 'toggle-group',
    id: 'alignment',
    mode: 'single',
    value: align.value,
    items: [
      { value: 'left', label: '左对齐' },
      { value: 'center', label: '居中' },
      { value: 'right', label: '右对齐' },
    ],
  },
  { type: 'separator', id: 'separator-3' },
  { type: 'button', id: 'share', label: '分享', accent: true },
]);

function updateToggle(
  group: RepoToolbarToggleGroupItem,
  value: string | string[] | undefined,
): void {
  if (group.id === 'emphasis') emphasis.value = value;
  if (group.id === 'alignment') align.value = value;
}

function handleAction(item: RepoToolbarActionItem): void {
  status.value = `已执行：${item.label}`;
}
</script>

<template>
  <div class="editor-toolbar-card">
    <RepoToolbar
      :items="items"
      aria-label="文档编辑工具"
      @action="handleAction"
      @update:toggle="updateToggle"
    >
      <template #item="{ item }">
        <template v-if="'id' in item && item.id === 'undo'">↶</template>
        <template v-else-if="'id' in item && item.id === 'redo'">↷</template>
        <template v-else-if="item.label === '粗体'"><strong>B</strong></template>
        <template v-else-if="item.label === '斜体'"><em>I</em></template>
        <template v-else-if="item.label === '下划线'"><u>U</u></template>
        <template v-else>{{ item.label }}</template>
      </template>
    </RepoToolbar>
    <div
      class="toolbar-document"
      :style="{
        textAlign: typeof align === 'string' ? (align as 'left' | 'center' | 'right') : 'left',
        fontWeight: Array.isArray(emphasis) && emphasis.includes('bold') ? 600 : 400,
        fontStyle: Array.isArray(emphasis) && emphasis.includes('italic') ? 'italic' : 'normal',
        textDecoration:
          Array.isArray(emphasis) && emphasis.includes('underline') ? 'underline' : 'none',
      }"
    >
      使用工具栏改变文本状态。可按 Tab 进入工具栏，再用方向键移动焦点。
    </div>
    <output>{{ status }}</output>
  </div>
</template>

<style scoped>
.editor-toolbar-card {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: var(--color-surface);
}

.editor-toolbar-card > :deep(.repo-toolbar) {
  margin: 14px;
}

.toolbar-document {
  min-height: 220px;
  padding: 34px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-size: 17px;
  line-height: 1.8;
}

.editor-toolbar-card output {
  display: block;
  padding: 9px 14px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
