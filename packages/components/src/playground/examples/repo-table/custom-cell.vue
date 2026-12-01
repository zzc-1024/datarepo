<script setup lang="ts">
import { RepoTable, type TableColumn } from '@repo/components';
import { h } from 'vue';
import { ref } from 'vue';

interface Service {
  name: string;
  status: 'online' | 'paused';
  endpoint: string;
}

const services: Service[] = [
  { name: '文档站', status: 'online', endpoint: '/docs' },
  { name: '模型服务', status: 'paused', endpoint: '/api/models' },
  { name: '消息网关', status: 'online', endpoint: '/api/chat' },
];
const actionMessage = ref('');

const columns: TableColumn<Service>[] = [
  { accessor: (row) => row.name, label: '服务' },
  {
    accessor: (row) => row.status,
    label: '状态',
    render: (row) =>
      h(
        'span',
        { class: ['service-status', row.status === 'online' ? 'is-online' : 'is-paused'] },
        row.status === 'online' ? '运行中' : '已暂停',
      ),
  },
  {
    accessor: (row) => row.endpoint,
    label: '操作',
    align: 'right',
    render: (row) =>
      h(
        'button',
        {
          class: 'service-action',
          type: 'button',
          onClick: () => (actionMessage.value = `已选择：${row.endpoint}`),
        },
        '查看',
      ),
  },
];
</script>

<template>
  <div class="custom-table">
    <RepoTable :data="services" :columns="columns" table-key="playground-services" />
    <p class="action-message" role="status">{{ actionMessage || '点击“查看”触发行级操作。' }}</p>
  </div>
</template>

<style>
.service-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.service-status::before {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  content: '';
}

.service-status.is-online {
  color: var(--color-primary);
}

.service-status.is-paused {
  color: var(--color-text-muted);
}

.service-action {
  padding: 4px 10px;
  border: 1px solid var(--color-border-strong);
  border-radius: 4px;
  background: var(--color-surface);
  color: var(--color-primary-hover);
  font-size: 12px;
  cursor: pointer;
}

.service-action:hover {
  border-color: var(--color-primary-border);
  background: var(--color-primary-soft);
}

.action-message {
  margin: 10px 0 0;
  color: var(--color-text-muted);
  font-size: 12px;
}
</style>
