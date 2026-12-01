<script setup lang="ts">
import { RepoToggleGroup, type RepoToggleGroupItem } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoToggleGroupFormatExample' });

const alignment = ref('left');
const alignments: RepoToggleGroupItem[] = [
  { value: 'left', label: '左对齐' },
  { value: 'center', label: '居中' },
  { value: 'right', label: '右对齐' },
];
const tools = ref<Array<string | number>>(['grid', 'ruler']);
const toolItems: RepoToggleGroupItem[] = [
  { value: 'grid', label: '网格' },
  { value: 'ruler', label: '标尺' },
  { value: 'guides', label: '参考线' },
];
</script>

<template>
  <div class="format-stage">
    <div class="format-toolbar">
      <RepoToggleGroup
        v-model="alignment"
        :items="alignments"
        type="single"
        aria-label="文本对齐方式"
      >
        <template #item="{ item }">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <template v-if="item.value === 'left'">
              <path d="M3 4h10M3 8h7M3 12h9" />
            </template>
            <template v-else-if="item.value === 'center'">
              <path d="M3 4h10M5 8h6M4 12h8" />
            </template>
            <template v-else>
              <path d="M3 4h10M6 8h7M4 12h9" />
            </template>
          </svg>
          <span>{{ item.label }}</span>
        </template>
      </RepoToggleGroup>

      <RepoToggleGroup
        v-model="tools"
        :items="toolItems"
        type="multiple"
        aria-label="画布辅助工具"
      />
    </div>
    <div class="format-canvas" :style="{ textAlign: alignment as 'left' | 'center' | 'right' }">
      <span v-if="tools.includes('grid')" class="canvas-grid"></span>
      <span v-if="tools.includes('ruler')" class="canvas-ruler"></span>
      <p>将工具栏中的状态映射到画布视图。</p>
    </div>
  </div>
</template>

<style scoped>
.format-stage {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.format-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.format-toolbar svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.4;
}

.format-canvas {
  position: relative;
  min-height: 230px;
  padding: 72px 36px;
  overflow: hidden;
  color: var(--color-text-primary);
  font-size: 18px;
  font-weight: 600;
}

.format-canvas p {
  position: relative;
  z-index: 1;
}

.canvas-grid,
.canvas-ruler {
  position: absolute;
  inset: 0;
}

.canvas-grid {
  background:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
  background-size: 20px 20px;
}

.canvas-ruler {
  top: 0;
  height: 16px;
  border-bottom: 1px solid var(--color-border-strong);
  background: repeating-linear-gradient(90deg, var(--color-text-muted) 0 1px, transparent 1px 10px);
  opacity: 0.45;
}
</style>
