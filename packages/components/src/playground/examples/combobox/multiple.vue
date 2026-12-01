<script setup lang="ts">
import { RepoCombobox, type RepoComboboxOption } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoComboboxMultipleExample' });

const values = ref<string[]>(['vue']);
const frameworks: RepoComboboxOption[] = [
  { value: 'vue', label: 'Vue', description: '渐进式框架' },
  { value: 'react', label: 'React', description: '声明式界面' },
  { value: 'svelte', label: 'Svelte', description: '编译时框架' },
  { value: 'solid', label: 'Solid', description: '细粒度响应式' },
];
const selectedLabels = computed(() =>
  frameworks.filter((item) => values.value.includes(item.value)).map((item) => item.label),
);
</script>

<template>
  <div class="stack-card">
    <div>
      <span>TECH STACK</span>
      <h4>支持框架</h4>
    </div>
    <RepoCombobox
      v-model="values"
      :items="frameworks"
      label="可选框架"
      placeholder="继续搜索并添加…"
      multiple
      :reset-search-term-on-select="false"
    />
    <div class="stack-pills">
      <span v-for="label in selectedLabels" :key="label">{{ label }}</span>
      <i v-if="selectedLabels.length === 0">尚未选择</i>
    </div>
  </div>
</template>

<style scoped>
.stack-card {
  display: grid;
  width: min(100%, 560px);
  gap: 18px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.stack-card > div:first-child span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.stack-card h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.stack-pills {
  display: flex;
  min-height: 28px;
  flex-wrap: wrap;
  gap: 7px;
}

.stack-pills span {
  padding: 4px 8px;
  border: 1px solid var(--color-primary-soft);
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-size: 11px;
}

.stack-pills i {
  color: var(--color-text-muted);
  font-size: 11px;
  font-style: normal;
}
</style>
