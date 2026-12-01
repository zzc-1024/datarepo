<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'editable/profile.vue',
    '即时编辑资料',
    '聚焦或点击编辑图标进入编辑态，Enter、按钮或失焦可提交新值。',
  ),
  createExample(
    'editable/controlled.vue',
    '仅按钮提交',
    'submitMode 为 none 时，仅确认按钮写入模型，取消和 Esc 保留旧值。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'string | null', description: '受控文本值，可使用 v-model。' },
  {
    name: 'defaultValue',
    type: 'string',
    description: '非受控模式下的初始文本。',
    defaultValue: "''",
  },
  { name: 'label', type: 'string', description: '输入字段的可见标签。' },
  {
    name: 'placeholder',
    type: 'string | { edit, preview }',
    description: '编辑态与预览态提示。',
    defaultValue: "'点击编辑'",
  },
  { name: 'dir', type: "'ltr' | 'rtl'", description: '字段阅读方向。' },
  {
    name: 'activationMode',
    type: "'focus' | 'dblclick' | 'none'",
    description: '进入编辑态的交互方式。',
    defaultValue: "'focus'",
  },
  {
    name: 'submitMode',
    type: "'blur' | 'enter' | 'none' | 'both'",
    description: '触发提交的交互方式。',
    defaultValue: "'blur'",
  },
  {
    name: 'selectOnFocus',
    type: 'boolean',
    description: '进入编辑态时是否全选文本。',
    defaultValue: 'true',
  },
  { name: 'maxLength', type: 'number', description: '允许输入的最大字符数。' },
  {
    name: 'disabled / readonly',
    type: 'boolean',
    description: '禁用编辑或设置只读。',
    defaultValue: 'false',
  },
  {
    name: 'autoResize',
    type: 'boolean',
    description: '是否按内容自动调整输入宽度。',
    defaultValue: 'false',
  },
  {
    name: 'startWithEditMode',
    type: 'boolean',
    description: '是否初始进入编辑态。',
    defaultValue: 'false',
  },
  { name: 'name / id', type: 'string', description: '表单字段名与稳定标识。' },
  {
    name: 'required',
    type: 'boolean',
    description: '是否作为必填表单字段。',
    defaultValue: 'false',
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '缺少可见标签时的输入无障碍名称。',
    defaultValue: "'可编辑文本'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: string) => void',
    description: '文本提交后模型值变化时触发。',
  },
  {
    name: 'submit',
    type: '(value: string | null | undefined) => void',
    description: '一次编辑被提交时触发。',
  },
  {
    name: 'update:state',
    type: "(state: 'edit' | 'submit' | 'cancel') => void",
    description: '编辑状态变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'preview', type: '{ modelValue, isEmpty }', description: '自定义静态预览内容。' },
  { name: 'hint', type: '—', description: '输入字段下方的辅助说明。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoEditable 可编辑文本"
    summary="静态展示时保持紧凑，触发编辑后自动进入输入状态。"
    description="RepoEditable 基于 Reka UI 管理预览、输入、提交与取消之间的状态切换，并提供清晰的编辑动作、键盘行为和表单字段语义。"
    import-path="import { RepoEditable } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
