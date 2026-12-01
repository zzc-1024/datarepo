<script setup lang="ts">
import {
  RepoContextMenu,
  type RepoContextMenuEntry,
  type RepoContextMenuSelectableEntry,
} from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoContextMenuBasicExample' });

const lastAction = ref('等待操作');
const items: RepoContextMenuEntry[] = [
  { type: 'label', id: 'file-actions', label: '文档操作' },
  { type: 'item', id: 'open', label: '打开', shortcut: 'Enter' },
  { type: 'item', id: 'preview', label: '快速预览', shortcut: 'Space' },
  {
    type: 'submenu',
    id: 'share',
    label: '共享给',
    children: [
      { type: 'item', id: 'share-link', label: '复制共享链接', shortcut: '⌘ L' },
      { type: 'item', id: 'share-team', label: '项目团队' },
      { type: 'item', id: 'share-email', label: '通过邮件发送' },
    ],
  },
  { type: 'separator', id: 'file-separator-1' },
  { type: 'item', id: 'rename', label: '重命名', shortcut: 'F2' },
  { type: 'item', id: 'duplicate', label: '创建副本', shortcut: '⌘ D' },
  { type: 'separator', id: 'file-separator-2' },
  { type: 'item', id: 'delete', label: '移至回收站', danger: true },
];

function handleSelect(entry: RepoContextMenuSelectableEntry): void {
  lastAction.value = `已选择：${entry.label}`;
}
</script>

<template>
  <div class="context-stage">
    <RepoContextMenu
      class="file-card"
      :items="items"
      aria-label="设计稿操作菜单"
      @select="handleSelect"
    >
      <template #trigger>
        <div class="file-card__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M6 3h8l4 4v14H6V3Z" />
            <path d="M14 3v5h4M9 13h6M9 17h4" />
          </svg>
        </div>
        <div class="file-card__copy">
          <strong>项目说明.design</strong>
          <span>2.4 MB · 10 分钟前</span>
        </div>
        <span class="file-card__hint">右键打开菜单</span>
      </template>
    </RepoContextMenu>

    <p class="context-status" aria-live="polite">{{ lastAction }}</p>
  </div>
</template>

<style scoped>
.context-stage {
  display: grid;
  min-height: 260px;
  place-items: center;
  align-content: center;
  gap: 16px;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background:
    linear-gradient(var(--color-surface-muted) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-surface-muted) 1px, transparent 1px),
    var(--color-surface-muted);
  background-size: 24px 24px;
}

.file-card {
  display: grid;
  width: min(100%, 410px);
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  padding: 16px 18px;
  border: 1px solid var(--color-border-strong);
  border-radius: 7px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  cursor: context-menu;
  transition:
    border-color 120ms ease,
    box-shadow 120ms ease;
}

.file-card[data-state='open'],
.file-card:hover {
  border-color: var(--color-primary-border);
  box-shadow: var(--shadow-card);
}

.file-card__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 6px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.file-card__icon svg {
  width: 23px;
  height: 23px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.4;
}

.file-card__copy {
  min-width: 0;
}

.file-card__copy strong,
.file-card__copy span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-card__copy strong {
  color: var(--color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.file-card__copy span {
  margin-top: 4px;
  color: var(--color-text-muted);
  font-size: 11px;
}

.file-card__hint {
  padding: 4px 7px;
  border-radius: 4px;
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: 10px;
}

.context-status {
  margin: 0;
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
}

@media (max-width: 560px) {
  .context-stage {
    padding: 20px;
  }

  .file-card {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .file-card__hint {
    grid-column: 1 / -1;
    justify-self: start;
  }
}
</style>
