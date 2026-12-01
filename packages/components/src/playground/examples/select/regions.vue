<script setup lang="ts">
import { RepoSelect, type RepoSelectOption } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoSelectRegionsExample' });

const regions = ref<string[]>(['ap-southeast-1']);
const options: RepoSelectOption[] = [
  { value: 'cn-shanghai', label: '华东 · 上海', group: '中国大陆' },
  { value: 'cn-beijing', label: '华北 · 北京', group: '中国大陆' },
  { value: 'ap-southeast-1', label: '新加坡', group: '亚太地区' },
  { value: 'ap-northeast-1', label: '东京', group: '亚太地区' },
  { value: 'eu-west-1', label: '都柏林', group: '欧洲', disabled: true },
];
</script>

<template>
  <div class="region-card">
    <div>
      <span>FAILOVER POLICY</span>
      <h4>容灾区域</h4>
      <p>多选时可使用 Space 连续切换多个区域。</p>
    </div>
    <RepoSelect
      v-model="regions"
      :items="options"
      label="已启用区域"
      placeholder="选择一个或多个区域"
      multiple
    />
    <div class="region-values">
      <span v-for="region in regions" :key="region">{{ region }}</span>
    </div>
  </div>
</template>

<style scoped>
.region-card {
  display: grid;
  width: min(100%, 560px);
  gap: 18px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.region-card > div:first-child span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.region-card h4 {
  margin: 7px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.region-card p {
  margin: 6px 0 0;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.region-values {
  display: flex;
  min-height: 30px;
  flex-wrap: wrap;
  gap: 7px;
}

.region-values span {
  padding: 4px 8px;
  border-radius: 4px;
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
