<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'repo-dialog/basic.vue',
    '表单对话框',
    '组合标题说明、表单内容与底部操作，支持遮罩、Esc 和关闭按钮关闭。',
  ),
  createExample(
    'repo-dialog/controlled.vue',
    '受控危险操作',
    '通过 v-model:open 管理状态，并使用 danger 语义突出需要二次确认的操作。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'open',
    type: 'boolean',
    description: '受控打开状态，可通过 v-model:open 使用；未传入时由组件内部管理。',
  },
  {
    name: 'defaultOpen',
    type: 'boolean',
    description: '非受控模式下的初始打开状态。',
    defaultValue: 'false',
  },
  { name: 'title', type: 'string', description: '对话框标题。' },
  { name: 'description', type: 'string', description: '标题下方的辅助说明。', defaultValue: "''" },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    description: '对话框最大宽度。',
    defaultValue: "'md'",
  },
  {
    name: 'tone',
    type: "'default' | 'danger'",
    description: '强调语义；danger 会调整图标区域的视觉表达。',
    defaultValue: "'default'",
  },
  {
    name: 'modal',
    type: 'boolean',
    description: '是否启用模态行为并限制对话框外部交互。',
    defaultValue: 'true',
  },
  {
    name: 'showClose',
    type: 'boolean',
    description: '是否显示右上角关闭按钮。',
    defaultValue: 'true',
  },
  {
    name: 'closeLabel',
    type: 'string',
    description: '关闭按钮的无障碍标签。',
    defaultValue: "'关闭对话框'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:open',
    type: '(value: boolean) => void',
    description: '对话框打开状态变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  {
    name: 'trigger',
    type: '{ open }',
    description: '打开对话框的触发元素，需仅提供一个可聚焦元素。',
  },
  { name: 'title', type: '—', description: '自定义标题内容，仍会保留对话框的标题语义。' },
  { name: 'description', type: '—', description: '自定义辅助说明内容。' },
  { name: 'icon', type: '—', description: '标题区左侧的图标。' },
  { name: 'default', type: '{ close }', description: '对话框主体；close 可用于程序化关闭。' },
  {
    name: 'footer',
    type: '{ close }',
    description: '底部操作区；close 可用于取消或完成操作后关闭。',
  },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoDialog 对话框"
    summary="用于承载需要用户确认、填写或暂时聚焦处理的内容。"
    description="RepoDialog 基于 Reka UI Dialog 构建，在遮罩、内容滚动和标题区域之外保留插槽扩展能力，同时自动获得焦点陷阱、Esc 关闭和标题关联等可访问行为。"
    import-path="import { RepoDialog } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
