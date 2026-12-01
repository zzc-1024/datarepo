<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'tabs/settings.vue',
    '账户设置标签页',
    '水平标签支持禁用项、受控值以及任意面板内容。',
  ),
  createExample(
    'tabs/vertical.vue',
    '纵向手动激活',
    '纵向布局使用手动激活：方向键只移动焦点，Enter 或 Space 激活面板。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'items', type: 'RepoTabItem[]', description: '标签页值、标题和禁用状态。' },
  { name: 'modelValue', type: 'string | number', description: '受控当前标签。' },
  { name: 'defaultValue', type: 'string | number', description: '非受控初始标签；默认首项。' },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    description: '标签页布局方向。',
    defaultValue: "'horizontal'",
  },
  {
    name: 'activationMode',
    type: "'automatic' | 'manual'",
    description: '聚焦时是否自动激活。',
    defaultValue: "'automatic'",
  },
  {
    name: 'loop',
    type: 'boolean',
    description: '键盘导航是否从末项循环到首项。',
    defaultValue: 'true',
  },
  {
    name: 'unmountOnHide',
    type: 'boolean',
    description: '非当前面板是否卸载。',
    defaultValue: 'true',
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '标签列表无障碍名称。',
    defaultValue: "'标签页'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: string | number) => void',
    description: '当前标签变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'trigger', type: '{ item }', description: '自定义标签按钮内容。' },
  { name: 'content', type: '{ item }', description: '每个标签关联的面板内容。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoTabs 标签页"
    summary="在同一工作区中切换平级内容面板。"
    description="RepoTabs 将 Reka Tabs 的方向、指示器、自动/手动激活与焦点管理封装为简洁数据 API。"
    import-path="import { RepoTabs } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
