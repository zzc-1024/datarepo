<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'combobox/assignee.vue',
    '搜索负责人',
    '分组选项、辅助说明、禁用项和聚焦自动打开组合使用。',
  ),
  createExample(
    'combobox/multiple.vue',
    '多选技术栈',
    '多选模式保留搜索词，可连续添加多个匹配项。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'items',
    type: 'RepoComboboxOption[]',
    description: 'value、label、description、group 和 disabled。',
  },
  { name: 'modelValue', type: 'T | T[]', description: '受控单值或多值。' },
  { name: 'defaultValue', type: 'T | T[]', description: '非受控初始值。' },
  { name: 'multiple', type: 'boolean', description: '是否允许多选。', defaultValue: 'false' },
  {
    name: 'label / placeholder / emptyText',
    type: 'string',
    description: '标签、输入提示和空结果文案。',
  },
  {
    name: 'openOnFocus / openOnClick',
    type: 'boolean',
    description: '输入聚焦或点击时是否打开列表。',
    defaultValue: 'false',
  },
  {
    name: 'resetSearchTermOnSelect',
    type: 'boolean',
    description: '选择后是否清空搜索词。',
    defaultValue: 'true',
  },
  {
    name: 'ignoreFilter',
    type: 'boolean',
    description: '禁用内置过滤，配合外部数据过滤。',
    defaultValue: 'false',
  },
  { name: 'disabled', type: 'boolean', description: '是否禁用整个组合框。', defaultValue: 'false' },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value) => void', description: '选中值变化时触发。' },
  {
    name: 'update:open',
    type: '(value: boolean) => void',
    description: '选项层打开状态变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'item', type: '{ item }', description: '自定义选项内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoCombobox 组合框"
    summary="带搜索输入、过滤、类型前置和完整键盘导航的候选列表。"
    description="RepoCombobox 将 Reka Combobox 的输入、锚点、Viewport 与选项封装为分组数据 API，支持单选和多选。"
    import-path="import { RepoCombobox } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
