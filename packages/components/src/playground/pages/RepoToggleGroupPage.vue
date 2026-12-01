<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'toggle-group/format.vue',
    '对齐与画布工具',
    '同一复合组件同时展示单选对齐方式与多选辅助工具。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'items',
    type: 'RepoToggleGroupItem[]',
    description: '切换项列表，包含 value、label 与 disabled。',
  },
  {
    name: 'modelValue',
    type: 'string | number | Array | undefined',
    description: '受控单值或多值。',
  },
  { name: 'defaultValue', type: 'string | number | Array', description: '非受控初始值。' },
  {
    name: 'type',
    type: "'single' | 'multiple'",
    description: '单选或多选模式。',
    defaultValue: "'single'",
  },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    description: '布局与方向键移动方向。',
    defaultValue: "'horizontal'",
  },
  {
    name: 'disabled / loop',
    type: 'boolean',
    description: '禁用整组或启用首尾循环。',
    defaultValue: 'false / true',
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '切换组无障碍名称。',
    defaultValue: "'切换选项'",
  },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value) => void', description: '单选或多选值变化时触发。' },
];

const slots: ReferenceItem[] = [
  { name: 'item', type: '{ item, selected }', description: '自定义选项内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoToggleGroup 切换组"
    summary="一组互斥或可多选的按压按钮，支持 roving focus。"
    description="RepoToggleGroup 将 Reka UI ToggleGroup 封装为数据驱动 API，适合对齐方式、视图模式和格式工具栏。"
    import-path="import { RepoToggleGroup } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
