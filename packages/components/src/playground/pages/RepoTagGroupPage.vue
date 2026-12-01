<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'tag-group/filters.vue',
    '可删除筛选标签',
    '多选标签支持键盘选择、Backspace/Delete 删除以及焦点恢复。',
  ),
  createExample('tag-group/status.vue', '单选状态标签', '使用不同语义色并设置至少保留一个单选值。'),
];

const props: ReferenceItem[] = [
  { name: 'items', type: 'RepoTagGroupItem[]', description: '标签值、文案、禁用与视觉语义。' },
  { name: 'modelValue', type: 'T | T[]', description: '受控选择值。' },
  {
    name: 'selectionMode',
    type: "'none' | 'single' | 'multiple'",
    description: '不可选、单选或多选。',
    defaultValue: "'none'",
  },
  {
    name: 'disallowEmptySelection',
    type: 'boolean',
    description: '是否禁止清空最后一个选择。',
    defaultValue: 'false',
  },
  {
    name: 'removable',
    type: 'boolean',
    description: '是否允许通过删除按钮或键盘移除。',
    defaultValue: 'false',
  },
  {
    name: 'disabled / loop',
    type: 'boolean',
    description: '禁用和键盘循环设置。',
    defaultValue: 'false / true',
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '标签组无障碍名称。',
    defaultValue: "'标签组'",
  },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value) => void', description: '标签选择变化时触发。' },
  {
    name: 'remove',
    type: '(values: T[]) => void',
    description: '用户删除标签时触发；父组件负责更新数据。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'item', type: '{ item }', description: '自定义标签内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoTagGroup 标签组"
    summary="可选择、可删除并支持键盘导航的标签集合。"
    description="RepoTagGroup 基于 Reka TagGroup 管理 roving focus、选择和删除语义，同时通过 tone 提供统一状态色。"
    import-path="import { RepoTagGroup } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
