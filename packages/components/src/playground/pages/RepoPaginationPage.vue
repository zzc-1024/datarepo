<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'pagination/results.vue',
    '成员列表分页',
    '受控页码驱动当前数据切片，并通过 summary 插槽展示页码进度。',
  ),
  createExample(
    'pagination/compact.vue',
    '紧凑日志分页',
    '展示首尾快捷键、双侧页码、省略号以及加载中的禁用状态。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'page', type: 'number', description: '受控当前页码，可使用 v-model:page。' },
  {
    name: 'defaultPage',
    type: 'number',
    description: '非受控模式下的初始页码。',
    defaultValue: '1',
  },
  { name: 'total', type: 'number', description: '数据总条数。', defaultValue: '0' },
  { name: 'itemsPerPage', type: 'number', description: '每页条数。', defaultValue: '10' },
  {
    name: 'siblingCount',
    type: 'number',
    description: '当前页两侧保留的页码数量。',
    defaultValue: '1',
  },
  {
    name: 'showEdges',
    type: 'boolean',
    description: '是否固定显示首尾页码和省略号。',
    defaultValue: 'true',
  },
  {
    name: 'clampPage',
    type: 'boolean',
    description: '总页数缩小时自动将页码限制到有效范围。',
    defaultValue: 'false',
  },
  {
    name: 'showFirstLast',
    type: 'boolean',
    description: '是否显示第一页和最后一页快捷按钮。',
    defaultValue: 'false',
  },
  {
    name: 'disabled',
    type: 'boolean',
    description: '是否禁用全部分页操作。',
    defaultValue: 'false',
  },
  { name: 'size', type: "'sm' | 'md'", description: '分页控件尺寸。', defaultValue: "'md'" },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '分页导航的无障碍标签。',
    defaultValue: "'分页导航'",
  },
];

const events: ReferenceItem[] = [
  { name: 'update:page', type: '(value: number) => void', description: '当前页码变化时触发。' },
];

const slots: ReferenceItem[] = [
  { name: 'summary', type: '{ page, pageCount }', description: '分页摘要，位于页码按钮旁。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoPagination 分页"
    summary="为列表数据提供紧凑页码、省略号和首尾导航。"
    description="RepoPagination 将 Reka UI 的分页计算封装为一致的视觉控件，保留受控页码、禁用状态、边界页和可访问导航语义。"
    import-path="import { RepoPagination } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
