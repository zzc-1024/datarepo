<script setup lang="ts">
import { RepoCheckbox } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoCheckboxIndeterminateExample' });

const selections = ref<string[]>(['design']);
const options = [
  { value: 'code', label: '代码变更' },
  { value: 'design', label: '设计交付' },
  { value: 'deploy', label: '生产部署' },
];
const parentValue = computed<boolean | 'indeterminate'>(() => {
  if (selections.value.length === 0) return false;
  if (selections.value.length === options.length) return true;
  return 'indeterminate';
});

function toggleAll(): void {
  selections.value =
    selections.value.length === options.length ? [] : options.map((option) => option.value);
}

function toggleOption(value: string, checked: boolean): void {
  selections.value = checked
    ? [...new Set([...selections.value, value])]
    : selections.value.filter((entry) => entry !== value);
}
</script>

<template>
  <div class="selection-card">
    <RepoCheckbox :model-value="parentValue" label="全部订阅类型" @update:model-value="toggleAll" />
    <div class="selection-children">
      <RepoCheckbox
        v-for="option in options"
        :key="option.value"
        :model-value="selections.includes(option.value)"
        :label="option.label"
        size="sm"
        @update:model-value="toggleOption(option.value, $event === true)"
      />
    </div>
    <span>{{ selections.length }} / {{ options.length }} 已订阅</span>
  </div>
</template>

<style scoped>
.selection-card {
  width: min(100%, 420px);
  margin: 0 auto;
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.selection-children {
  display: grid;
  gap: 12px;
  margin: 16px 0 18px 26px;
  padding-left: 16px;
  border-left: 1px solid var(--color-border);
}

.selection-card > span {
  display: block;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
