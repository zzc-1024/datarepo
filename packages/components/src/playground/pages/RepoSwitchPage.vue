<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'switch/security.vue',
    '安全策略开关',
    '用于相互独立的即时设置，并展示字符串自定义开关值。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'T | null', description: '受控开关值。' },
  { name: 'defaultValue', type: 'T', description: '非受控模式的初始值。' },
  { name: 'trueValue / falseValue', type: 'T', description: '打开和关闭时的自定义值。' },
  { name: 'label / description', type: 'string', description: '可见标签和辅助说明。' },
  {
    name: 'disabled / required',
    type: 'boolean',
    description: '禁用状态和表单必填约束。',
    defaultValue: 'false',
  },
  { name: 'name / value', type: 'string', description: '表单字段名与提交值。' },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value: T) => void', description: '开关值变化时触发。' },
];

const slots: ReferenceItem[] = [];
</script>

<template>
  <ComponentDocLayout
    title="RepoSwitch 开关"
    summary="用于独立设置项的二态开关，支持键盘、表单和自定义值。"
    description="RepoSwitch 在 Reka UI Switch 上统一轨道、滑块与标签布局，支持立即生效设置、禁用态和自定义字符串或数字值。"
    import-path="import { RepoSwitch } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
