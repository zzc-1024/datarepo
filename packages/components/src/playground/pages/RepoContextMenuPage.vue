<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'context-menu/basic.vue',
    '文件操作菜单',
    '右键打开菜单，包含快捷键、危险操作和可碰撞翻转的二级菜单。',
  ),
  createExample(
    'context-menu/stateful.vue',
    '勾选与单选项',
    '勾选项可保持菜单打开，单选组与外部状态双向同步。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'items',
    type: 'RepoContextMenuEntry[]',
    description: '菜单标签、普通项、子菜单、勾选项、单选组或分隔线。',
  },
  { name: 'open', type: 'boolean', description: '受控打开状态，可配合 v-model:open。' },
  { name: 'modal', type: 'boolean', description: '是否限制菜单外部交互。', defaultValue: 'true' },
  { name: 'dir', type: "'ltr' | 'rtl'", description: '菜单阅读方向。' },
  { name: 'disabled', type: 'boolean', description: '禁用右键和触控长按。', defaultValue: 'false' },
  {
    name: 'pressOpenDelay',
    type: 'number',
    description: '触控长按触发延迟，单位毫秒。',
    defaultValue: '700',
  },
  {
    name: 'loop',
    type: 'boolean',
    description: '键盘焦点是否在菜单项之间循环。',
    defaultValue: 'true',
  },
  {
    name: 'collisionPadding',
    type: 'number',
    description: '菜单与视口边缘的避让间距。',
    defaultValue: '8',
  },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '菜单的无障碍标签。',
    defaultValue: "'上下文菜单'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:open',
    type: '(value: boolean) => void',
    description: '菜单打开状态变化时触发。',
  },
  {
    name: 'select',
    type: '(entry, event) => void',
    description: '普通项、勾选项或单选项被选择时触发。',
  },
  {
    name: 'update:checkbox',
    type: '(entry, checked) => void',
    description: '勾选菜单项状态变化时触发。',
  },
  { name: 'update:radio', type: '(group, value) => void', description: '单选菜单组值变化时触发。' },
];

const slots: ReferenceItem[] = [
  { name: 'trigger', type: '—', description: '右键或长按的触发区域。' },
  { name: 'item', type: '{ item }', description: '自定义普通菜单项和子菜单触发项。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoContextMenu 上下文菜单"
    summary="在指针位置打开的操作菜单，支持右键、触控长按与完整键盘导航。"
    description="RepoContextMenu 以数据描述菜单层级，并由 Reka UI 处理定位、碰撞避让、菜单焦点与触控长按；同时支持禁用项、子菜单、勾选组和单选组。"
    import-path="import { RepoContextMenu } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
