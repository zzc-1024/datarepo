<script setup lang="ts">
import { RepoTagGroup, type RepoTagGroupItem } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoTagGroupStatusExample' });

const selected = ref('ready');
const stages: RepoTagGroupItem[] = [
  { value: 'ready', label: '就绪', tone: 'success' },
  { value: 'review', label: '评审中', tone: 'warning' },
  { value: 'blocked', label: '已阻塞', tone: 'danger' },
  { value: 'archived', label: '已归档', disabled: true },
];
</script>

<template>
  <div class="status-card">
    <div class="status-art">
      <span>{{ selected }}</span>
    </div>
    <div class="status-copy">
      <h4>发布检查</h4>
      <p>单选标签组适合少量互斥状态。</p>
      <RepoTagGroup
        v-model="selected"
        :items="stages"
        selection-mode="single"
        disallow-empty-selection
        aria-label="发布状态"
      />
    </div>
  </div>
</template>

<style scoped>
.status-card {
  display: flex;
  width: min(100%, 620px);
  align-items: flex-start;
  gap: 20px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: var(--color-surface);
}

.status-art {
  display: grid;
  width: 92px;
  height: 92px;
  place-items: center;
  flex: 0 0 auto;
  border-radius: 8px;
  background: var(--color-primary-soft);
}

.status-art span {
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.status-copy h4 {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.status-copy p {
  margin: 6px 0 18px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 520px) {
  .status-card {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
