<script setup lang="ts">
import { RepoSelect, type RepoSelectOption } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoSelectEnvironmentExample' });

const environment = ref('staging');
const environments: RepoSelectOption[] = [
  { value: 'production', label: 'Production', description: '生产流量', group: '正式环境' },
  { value: 'staging', label: 'Staging', description: '预发布验证', group: '正式环境' },
  { value: 'development', label: 'Development', description: '共享开发环境', group: '开发环境' },
  { value: 'preview', label: 'Preview', description: '仅当前分支', group: '开发环境' },
  { value: 'legacy', label: 'Legacy', description: '已冻结', group: '归档环境', disabled: true },
];
</script>

<template>
  <div class="deployment-card">
    <div class="deployment-heading">
      <span>DEPLOYMENT TARGET</span>
      <h4>发布目标</h4>
      <p>从可用工作区环境中选择本次部署目标。</p>
    </div>
    <RepoSelect
      v-model="environment"
      :items="environments"
      label="环境"
      placeholder="选择部署环境"
    />
    <div class="deployment-summary">
      <span class="deployment-dot"></span>
      <strong>{{ environment }}</strong>
      <small>最近同步 · 2 分钟前</small>
    </div>
  </div>
</template>

<style scoped>
.deployment-card {
  width: min(100%, 560px);
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.deployment-heading > span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.deployment-heading h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 17px;
}

.deployment-heading p {
  margin: 6px 0 20px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.deployment-summary {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 8px;
  align-items: center;
  margin-top: 18px;
  padding: 12px 14px;
  border: 1px solid var(--color-primary-soft);
  border-radius: 5px;
  background: var(--color-primary-soft);
}

.deployment-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-primary);
}

.deployment-summary strong {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 11px;
}

.deployment-summary small {
  color: var(--color-text-muted);
  font-size: 10px;
}
</style>
