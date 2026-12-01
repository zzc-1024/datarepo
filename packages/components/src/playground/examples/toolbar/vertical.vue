<script setup lang="ts">
import { RepoToolbar, type RepoToolbarItem } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoToolbarVerticalExample' });

const active = ref<string | string[] | undefined>('select');
const event = ref('未执行操作');
const items = computed<RepoToolbarItem[]>(() => [
  {
    type: 'toggle-group',
    id: 'canvas-tools',
    mode: 'single',
    value: active.value,
    items: [
      { value: 'select', label: '选择' },
      { value: 'draw', label: '绘制' },
      { value: 'comment', label: '评论' },
    ],
  },
  { type: 'separator', id: 'separator' },
  { type: 'button', id: 'zoom-in', label: '放大' },
  { type: 'button', id: 'zoom-out', label: '缩小' },
]);

function updateToggle(_group: unknown, value: string | string[] | undefined): void {
  active.value = value;
}
</script>

<template>
  <div class="canvas-stage">
    <RepoToolbar
      class="canvas-toolbar"
      :items="items"
      orientation="vertical"
      aria-label="画布工具"
      @action="(item) => (event = `已执行：${item.label}`)"
      @update:toggle="updateToggle"
    >
      <template #item="{ item }">
        <span v-if="'value' in item && item.value === 'select'">↖</span>
        <span v-else-if="'value' in item && item.value === 'draw'">✎</span>
        <span v-else-if="'value' in item && item.value === 'comment'">◌</span>
        <span v-else-if="item.label === '放大'">＋</span>
        <span v-else>－</span>
      </template>
    </RepoToolbar>
    <div class="canvas-area">
      <span>Canvas / 1280 × 720</span>
      <div class="canvas-shape">当前工具：{{ active }}</div>
      <output>{{ event }}</output>
    </div>
  </div>
</template>

<style scoped>
.canvas-stage {
  display: flex;
  min-height: 320px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface-muted);
}

.canvas-toolbar {
  margin: 16px 0 16px 16px;
  align-self: flex-start;
}

.canvas-area {
  position: relative;
  display: grid;
  flex: 1;
  place-items: center;
  margin: 16px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  background:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px), var(--color-surface);
  background-size: 24px 24px;
}

.canvas-area > span {
  position: absolute;
  top: 10px;
  left: 12px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 9px;
}

.canvas-shape {
  display: grid;
  width: 180px;
  height: 110px;
  place-items: center;
  border: 1px solid var(--color-primary);
  border-radius: 6px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 11px;
}

.canvas-area output {
  position: absolute;
  right: 12px;
  bottom: 10px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 9px;
}
</style>
