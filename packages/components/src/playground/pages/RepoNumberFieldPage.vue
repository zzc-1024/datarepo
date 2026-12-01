<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'number-field/order.vue',
    '订单数量与货币',
    '整数组量与货币格式使用同一组件，输入值与小计实时同步。',
  ),
  createExample(
    'number-field/limits.vue',
    '范围、步进与百分比',
    '展示最大最小值、起始值、滚轮策略和百分比格式。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'number | null', description: '受控数值。' },
  { name: 'defaultValue', type: 'number', description: '非受控初始值。' },
  {
    name: 'min / max / step',
    type: 'number',
    description: '范围与步进。',
    defaultValue: '— / — / 1',
  },
  { name: 'startingValue', type: 'number', description: '空字段第一次递增或递减时使用的值。' },
  {
    name: 'formatOptions',
    type: 'Intl.NumberFormatOptions',
    description: '小数、百分比、货币等格式化选项。',
  },
  { name: 'locale', type: 'string', description: '数字格式化语言环境。' },
  {
    name: 'stepSnapping',
    type: 'boolean',
    description: '是否自动吸附到步进网格。',
    defaultValue: 'true',
  },
  {
    name: 'allowInvalid',
    type: 'boolean',
    description: '是否保留超范围输入供外部校验。',
    defaultValue: 'false',
  },
  {
    name: 'disabled / readonly',
    type: 'boolean',
    description: '禁用输入或设为只读。',
    defaultValue: 'false',
  },
  {
    name: 'disableWheelChange',
    type: 'boolean',
    description: '禁止滚轮改变值。',
    defaultValue: 'false',
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: number | undefined) => void',
    description: '数值变化或清空时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'default', type: '{ value }', description: '输入框右侧之后的附加内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoNumberField 数字输入"
    summary="具备步进按钮、键盘、滚轮与国际化数字格式的输入控件。"
    description="RepoNumberField 保留 Reka Number Field 的本地化解析、范围与 Spinbutton 语义，并统一标签、步进按钮和焦点样式。"
    import-path="import { RepoNumberField } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
