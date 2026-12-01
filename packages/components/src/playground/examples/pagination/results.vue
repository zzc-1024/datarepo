<script setup lang="ts">
import { RepoPagination } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoPaginationResultsExample' });

const page = ref(3);
const pageSize = 6;
const roles = ['前端工程师', '产品设计师', '后端工程师', '测试工程师'];
const members = Array.from({ length: 46 }, (_, index) => ({
  id: index + 1,
  name: `协作者 ${String(index + 1).padStart(2, '0')}`,
  role: roles[index % roles.length],
  active: index % 5 !== 4,
}));
const visibleMembers = computed(() =>
  members.slice((page.value - 1) * pageSize, page.value * pageSize),
);
</script>

<template>
  <div class="members-card">
    <div class="members-heading">
      <div>
        <span>TEAM DIRECTORY</span>
        <h4>项目成员</h4>
      </div>
      <b>{{ members.length }}</b>
    </div>

    <ul class="member-list">
      <li v-for="member in visibleMembers" :key="member.id">
        <span class="member-avatar">{{ member.id }}</span>
        <div>
          <strong>{{ member.name }}</strong>
          <span>{{ member.role }}</span>
        </div>
        <i :class="{ inactive: !member.active }">
          {{ member.active ? '在线' : '离线' }}
        </i>
      </li>
    </ul>

    <div class="members-footer">
      <RepoPagination
        v-model:page="page"
        :total="members.length"
        :items-per-page="pageSize"
        :sibling-count="1"
      >
        <template #summary="{ page: currentPage, pageCount }">
          <span>第 {{ currentPage }} / {{ pageCount }} 页</span>
        </template>
      </RepoPagination>
    </div>
  </div>
</template>

<style scoped>
.members-card {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.members-heading {
  display: flex;
  min-height: 72px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--color-border);
}

.members-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.members-heading h4 {
  margin: 5px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.members-heading b {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
}

.member-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  padding: 0;
  list-style: none;
}

.member-list li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  min-height: 64px;
  padding: 10px 18px;
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.member-avatar {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 5px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
}

.member-list strong,
.member-list div > span {
  display: block;
}

.member-list strong {
  color: var(--color-text-primary);
  font-size: 12px;
  font-weight: 500;
}

.member-list div > span {
  margin-top: 3px;
  color: var(--color-text-muted);
  font-size: 10px;
}

.member-list i {
  color: var(--color-primary);
  font-size: 10px;
  font-style: normal;
}

.member-list i::before {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 4px;
  border-radius: 50%;
  background: currentColor;
  content: '';
}

.member-list i.inactive {
  color: var(--color-text-muted);
}

.members-footer {
  display: flex;
  justify-content: flex-end;
  padding: 14px 18px;
  background: var(--color-surface-muted);
}

.members-footer :deep(span) {
  font-size: 11px;
}

@media (max-width: 680px) {
  .member-list {
    grid-template-columns: 1fr;
  }

  .members-footer {
    justify-content: flex-start;
  }
}
</style>
