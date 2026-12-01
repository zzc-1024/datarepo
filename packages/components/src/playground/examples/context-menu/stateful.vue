<script setup lang="ts">
import {
  RepoContextMenu,
  type RepoContextMenuCheckboxItem,
  type RepoContextMenuEntry,
  type RepoContextMenuRadioGroup,
} from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoContextMenuStatefulExample' });

const showGrid = ref(true);
const showDetails = ref(false);
const sortBy = ref('updated');

const items = computed<RepoContextMenuEntry[]>(() => [
  { type: 'label', id: 'view-label', label: '视图选项' },
  {
    type: 'checkbox',
    id: 'show-grid',
    label: '对齐网格',
    checked: showGrid.value,
    keepOpen: true,
  },
  {
    type: 'checkbox',
    id: 'show-details',
    label: '显示详细信息',
    checked: showDetails.value,
    keepOpen: true,
  },
  { type: 'separator', id: 'view-separator' },
  { type: 'label', id: 'sort-label', label: '排序方式' },
  {
    type: 'radio',
    id: 'sort-group',
    value: sortBy.value,
    items: [
      { value: 'name', label: '名称' },
      { value: 'updated', label: '最近更新' },
      { value: 'size', label: '文件大小' },
    ],
  },
]);

function updateCheckbox(entry: RepoContextMenuCheckboxItem, checked: boolean): void {
  if (entry.id === 'show-grid') showGrid.value = checked;
  if (entry.id === 'show-details') showDetails.value = checked;
}

function updateRadio(group: RepoContextMenuRadioGroup, value: string): void {
  if (group.id === 'sort-group') sortBy.value = value;
}
</script>

<template>
  <div class="view-stage" :class="{ 'view-stage--grid': showGrid }">
    <RepoContextMenu
      class="view-card"
      :items="items"
      aria-label="文件视图菜单"
      @update:checkbox="updateCheckbox"
      @update:radio="updateRadio"
    >
      <template #trigger>
        <span class="view-card__badge">右键设置</span>
        <div class="preview-folder">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div>
          <strong>共享素材</strong>
          <p v-if="showDetails">按“{{ sortBy }}”排序 · 8 个项目</p>
        </div>
      </template>
    </RepoContextMenu>
  </div>
</template>

<style scoped>
.view-stage {
  display: grid;
  min-height: 260px;
  place-items: center;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface-muted);
}

.view-stage--grid {
  background:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px), var(--color-surface-muted);
  background-size: 22px 22px;
}

.view-card {
  position: relative;
  display: grid;
  width: min(100%, 300px);
  gap: 12px;
  padding: 32px 24px 24px;
  border: 1px solid var(--color-border-strong);
  border-radius: 7px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  cursor: context-menu;
}

.view-card__badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 6px;
  border-radius: 3px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
}

.preview-folder {
  position: relative;
  width: 64px;
  height: 48px;
  border: 1px solid var(--color-warning);
  border-radius: 5px;
  background: var(--color-warning-soft);
}

.preview-folder::before {
  position: absolute;
  top: -7px;
  left: 7px;
  width: 25px;
  height: 8px;
  border: 1px solid var(--color-warning);
  border-bottom: 0;
  border-radius: 4px 4px 0 0;
  background: var(--color-warning-soft);
  content: '';
}

.preview-folder span {
  position: absolute;
  right: 10px;
  bottom: 10px;
  left: 10px;
  height: 4px;
  border-radius: 3px;
  background: var(--color-warning-soft);
}

.preview-folder span:nth-child(2) {
  bottom: 18px;
  right: 18px;
}

.preview-folder span:nth-child(3) {
  bottom: 26px;
  right: 28px;
}

.view-card strong {
  display: block;
  color: var(--color-text-primary);
  font-size: 15px;
}

.view-card p {
  margin: 5px 0 0;
  color: var(--color-text-secondary);
  font-size: 11px;
}
</style>
