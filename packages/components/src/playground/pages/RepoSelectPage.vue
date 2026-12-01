<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'select/environment.vue',
    '部署环境',
    '分组、禁用项、辅助说明和与触发器同宽的弹出层。',
  ),
  createExample(
    'select/regions.vue',
    '多选容灾区域',
    '多选值在 Trigger 中自动汇总，并支持键盘切换。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'items', type: 'RepoSelectOption[]', description: '选项数据与可选分组。' },
  { name: 'modelValue', type: 'T | T[]', description: '受控单值或多值。' },
  { name: 'defaultValue', type: 'T | T[]', description: '非受控初始值。' },
  {
    name: 'multiple',
    type: 'boolean',
    description: '是否允许选择多个选项。',
    defaultValue: 'false',
  },
  { name: 'label / placeholder', type: 'string', description: '可见标签和未选择提示。' },
  {
    name: 'position',
    type: "'item-aligned' | 'popper'",
    description: '选项层定位模式。',
    defaultValue: "'popper'",
  },
  {
    name: 'disabled / required',
    type: 'boolean',
    description: '禁用与表单必填约束。',
    defaultValue: 'false',
  },
  { name: 'name', type: 'string', description: '表单字段名。' },
  { name: 'dir', type: "'ltr' | 'rtl'", description: '阅读方向。' },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value) => void', description: '选中值变化时触发。' },
  { name: 'update:open', type: '(value: boolean) => void', description: '弹出层状态变化时触发。' },
];

const slots: ReferenceItem[] = [];
</script>

<template>
  <ComponentDocLayout
    title="RepoSelect 选择器"
    summary="按钮触发的分组选择器，适合单值、多值和表单提交。"
    description="RepoSelect 基于 Reka Select 管理定位、类型前置、表单隐藏控件和键盘焦点，视觉层统一触发器与选项列表。"
    import-path="import { RepoSelect } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
