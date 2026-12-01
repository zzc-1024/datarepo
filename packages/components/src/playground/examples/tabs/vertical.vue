<script setup lang="ts">
import { RepoTabs, type RepoTabItem } from '@repo/components';

defineOptions({ name: 'RepoTabsVerticalExample' });

const tabs: RepoTabItem[] = [
  { value: 'overview', label: '概览' },
  { value: 'activity', label: '活动' },
  { value: 'members', label: '成员' },
  { value: 'settings', label: '设置' },
];
</script>

<template>
  <RepoTabs
    class="vertical-tabs-card"
    :items="tabs"
    default-value="overview"
    orientation="vertical"
    activation-mode="manual"
    aria-label="项目详情"
  >
    <template #content="{ item }">
      <div class="vertical-panel">
        <span>{{ String(item.value).toUpperCase() }}</span>
        <h4>{{ item.label }}</h4>
        <p>使用方向键移动焦点，并按 Enter 或 Space 手动激活当前面板。</p>
        <div class="panel-metric">
          <strong>{{
            item.value === 'members' ? '12' : item.value === 'activity' ? '38' : '84%'
          }}</strong>
          <small>{{ item.value === 'overview' ? '完成度' : '当前统计' }}</small>
        </div>
      </div>
    </template>
  </RepoTabs>
</template>

<style scoped>
.vertical-tabs-card {
  min-height: 300px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.vertical-panel {
  min-height: 240px;
  padding: 14px;
}

.vertical-panel > span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.vertical-panel h4 {
  margin: 8px 0 0;
  color: var(--color-text-primary);
  font-size: 18px;
}

.vertical-panel p {
  max-width: 38rem;
  margin: 10px 0 24px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.7;
}

.panel-metric {
  display: inline-grid;
  gap: 2px;
  padding: 14px 18px;
  border: 1px solid var(--color-primary-soft);
  border-radius: 6px;
  background: var(--color-primary-soft);
}

.panel-metric strong {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 20px;
}

.panel-metric small {
  color: var(--color-text-secondary);
  font-size: 10px;
}
</style>
