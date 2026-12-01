<script setup lang="ts">
import { RepoCombobox, type RepoComboboxOption } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoComboboxAssigneeExample' });

const selected = ref<string>();
const people: RepoComboboxOption[] = [
  { value: 'alex', label: 'Alex Morgan', description: '前端工程师', group: '开发团队' },
  { value: 'sam', label: 'Sam Chen', description: '产品设计师', group: '开发团队' },
  { value: 'mina', label: 'Mina Lee', description: '后端工程师', group: '平台团队' },
  { value: 'leo', label: 'Leo Wang', description: '测试负责人', group: '平台团队' },
  {
    value: 'former',
    label: 'Former Member',
    description: '已离开项目',
    group: '其他',
    disabled: true,
  },
];
</script>

<template>
  <div class="assignee-card">
    <div class="assignee-heading">
      <span>ISSUE #1842</span>
      <h4>分配负责人</h4>
      <p>输入姓名过滤候选人，使用方向键高亮并回车选择。</p>
    </div>
    <RepoCombobox
      v-model="selected"
      :items="people"
      label="负责人"
      placeholder="搜索成员…"
      open-on-focus
    >
      <template #item="{ item }">
        <span class="person-avatar">{{ String(item.label).slice(0, 1) }}</span>
        <span class="person-copy">
          <strong>{{ item.label }}</strong>
          <small>{{ item.description }}</small>
        </span>
      </template>
    </RepoCombobox>
    <output>{{ selected ? `已分配给 ${selected}` : '尚未选择负责人' }}</output>
  </div>
</template>

<style scoped>
.assignee-card {
  width: min(100%, 560px);
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.assignee-heading > span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
}

.assignee-heading h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.assignee-heading p {
  margin: 6px 0 20px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.assignee-card output {
  display: block;
  margin-top: 14px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}

.person-avatar {
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
}

.person-copy {
  min-width: 0;
}

.person-copy strong,
.person-copy small {
  display: block;
}

.person-copy strong {
  color: inherit;
  font-size: 12px;
  font-weight: 500;
}

.person-copy small {
  margin-top: 2px;
  color: var(--color-text-muted);
  font-size: 10px;
}
</style>
