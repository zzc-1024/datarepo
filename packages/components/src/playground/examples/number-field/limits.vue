<script setup lang="ts">
import { RepoNumberField } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoNumberFieldLimitsExample' });

const cpu = ref(4);
const ratio = ref(0.35);
</script>

<template>
  <div class="resource-card">
    <div class="resource-heading">
      <h4>部署资源</h4>
      <span>EDGE · SHANGHAI</span>
    </div>
    <RepoNumberField
      v-model="cpu"
      label="CPU 核心"
      :min="1"
      :max="16"
      :step="1"
      :starting-value="4"
      disable-wheel-change
    />
    <RepoNumberField
      v-model="ratio"
      label="峰值预留比例"
      :min="0"
      :max="1"
      :step="0.05"
      :format-options="{ style: 'percent', maximumFractionDigits: 0 }"
    />
    <p>当前配置：{{ cpu }} 核，峰值预留 {{ Math.round((ratio ?? 0) * 100) }}%。</p>
  </div>
</template>

<style scoped>
.resource-card {
  display: grid;
  width: min(100%, 520px);
  gap: 18px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.resource-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);
}

.resource-heading h4 {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 15px;
}

.resource-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
}

.resource-card p {
  margin: 0;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 11px;
}
</style>
