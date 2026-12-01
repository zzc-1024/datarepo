<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'checkbox/settings.vue',
    '通知偏好',
    '支持普通布尔值和自定义 true/false 值，标签与辅助说明自动关联。',
  ),
  createExample(
    'checkbox/indeterminate.vue',
    '不确定状态',
    '父级复选框根据子项选择数量展示未选、全选或不确定状态。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'modelValue',
    type: "T | 'indeterminate' | null",
    description: '受控值；T 为布尔、字符串或数字。',
  },
  { name: 'defaultValue', type: "T | 'indeterminate'", description: '非受控模式的初始值。' },
  { name: 'trueValue / falseValue', type: 'T', description: '选中和未选中时使用的自定义值。' },
  { name: 'label', type: 'string', description: '复选框可见标签。' },
  { name: 'description', type: 'string', description: '标签下方辅助说明。' },
  {
    name: 'disabled / required',
    type: 'boolean',
    description: '禁用状态和表单必填约束。',
    defaultValue: 'false',
  },
  { name: 'name / value', type: 'string | number', description: '表单字段名及提交值。' },
  { name: 'size', type: "'sm' | 'md'", description: '视觉尺寸。', defaultValue: "'md'" },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: "(value: T | 'indeterminate') => void",
    description: '选中值变化时触发。',
  },
];

const slots: ReferenceItem[] = [];
</script>

<template>
  <ComponentDocLayout
    title="RepoCheckbox 复选框"
    summary="支持普通、禁用、不确定状态与自定义提交值的三态复选框。"
    description="RepoCheckbox 基于 Reka UI Checkbox 构建，键盘、表单提交和 aria 状态由底层维护，视图层统一标签、说明和选中动画。"
    import-path="import { RepoCheckbox } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
