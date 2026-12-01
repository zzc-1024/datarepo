<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'toolbar/editor.vue',
    '富文本工具栏',
    '按钮、分隔线、单选组和多选组共同驱动编辑器状态。',
  ),
  createExample(
    'toolbar/vertical.vue',
    '纵向画布工具栏',
    '纵向 roving focus 适合绘图、设计画布和侧边操作区。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'items', type: 'RepoToolbarItem[]', description: '按钮、链接、分隔线或切换组。' },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    description: '工具栏布局和方向键方向。',
    defaultValue: "'horizontal'",
  },
  { name: 'dir', type: "'ltr' | 'rtl'", description: '阅读方向。' },
  { name: 'loop', type: 'boolean', description: '键盘焦点是否首尾循环。', defaultValue: 'true' },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '工具栏无障碍名称。',
    defaultValue: "'工具栏'",
  },
];

const events: ReferenceItem[] = [
  { name: 'action', type: '(item, event) => void', description: '普通按钮或链接被激活时触发。' },
  { name: 'update:toggle', type: '(group, value) => void', description: '切换组值变化时触发。' },
];

const slots: ReferenceItem[] = [
  { name: 'item', type: '{ item, group? }', description: '自定义按钮、链接或切换项内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoToolbar 工具栏"
    summary="将常用动作、链接和切换状态组织为可键盘导航的控制组。"
    description="RepoToolbar 基于 Reka Toolbar 提供 roving focus、方向键、Home/End 以及水平/纵向布局，并通过数据项统一按钮、链接和切换组。"
    import-path="import { RepoToolbar } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
