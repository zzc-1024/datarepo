<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'pin-input/verification.vue',
    '邮箱验证码',
    '六位文本验证码支持自动移动焦点、完整粘贴、OTP 提示和分隔线。',
  ),
  createExample(
    'pin-input/numeric.vue',
    '数字部署密码',
    '四位数字输入支持遮罩、必填约束和完整输入事件。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'modelValue',
    type: 'string[] | Array<number | undefined> | null',
    description: '受控验证码。',
  },
  { name: 'length', type: 'number', description: '输入位数。', defaultValue: '6' },
  {
    name: 'type',
    type: "'text' | 'number'",
    description: '接受文本或数字。',
    defaultValue: "'text'",
  },
  { name: 'mask', type: 'boolean', description: '是否遮罩已输入字符。', defaultValue: 'false' },
  {
    name: 'otp',
    type: 'boolean',
    description: '是否开启一次性验证码自动识别。',
    defaultValue: 'false',
  },
  { name: 'placeholder', type: 'string', description: '每个空位的占位字符。' },
  {
    name: 'separatorsAfter',
    type: 'number[]',
    description: '在哪些输入位后显示分隔线。',
    defaultValue: '[]',
  },
  {
    name: 'disabled / required',
    type: 'boolean',
    description: '禁用和表单必填状态。',
    defaultValue: 'false',
  },
  { name: 'name / id', type: 'string', description: '表单字段名和稳定标识。' },
];

const events: ReferenceItem[] = [
  { name: 'update:modelValue', type: '(value) => void', description: '任意验证码位变化时触发。' },
  { name: 'complete', type: '(value) => void', description: '全部输入位填满时触发。' },
];

const slots: ReferenceItem[] = [];
</script>

<template>
  <ComponentDocLayout
    title="RepoPinInput 验证码"
    summary="逐位输入、粘贴与自动聚焦的一次性验证码控件。"
    description="RepoPinInput 保留 Reka Pin Input 的 OTP、数字模式、方向键和退格导航，同时提供统一的单元格、遮罩与分隔线。"
    import-path="import { RepoPinInput } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
