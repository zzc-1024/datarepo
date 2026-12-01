<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'web-layout/basic.vue',
    '侧栏导航与后台页面',
    '从左侧导航打开页面，通过页签切换；只有点击叉号才会关闭页面，且保留最后一个页面。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'navigationItems',
    type: 'WebLayoutNavigationItem[]',
    description: '左侧导航数据，可包含分组、禁用状态、SVG 路径或图片图标。',
  },
  {
    name: 'openPages',
    type: 'WebLayoutPage[]',
    description: '已打开的页面页签，包含唯一 value 与显示 label。',
  },
  {
    name: 'activePage',
    type: 'string | number | null',
    description: '当前激活页面，同时同步左侧导航选中状态。',
  },
  {
    name: 'compactBreakpoint',
    type: 'number',
    description: '容器宽度低于该值时，左侧导航切换为抽屉。',
    defaultValue: '720',
  },
  {
    name: 'sidebarWidth',
    type: 'number',
    description: '桌面状态下侧栏的最大宽度。',
    defaultValue: '240',
  },
];

const events: ReferenceItem[] = [
  { name: 'navigate', type: '(value) => void', description: '用户从左侧列表打开页面时触发。' },
  {
    name: 'activate-page',
    type: '(value) => void',
    description: '用户切换到已打开页签时触发。',
  },
  {
    name: 'close-page',
    type: '(value) => void',
    description: '页签多于一个且用户点击叉号时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'default', type: '—', description: '右侧页面内容区域。' },
  { name: 'sidebar-header', type: '—', description: '侧栏顶部区域。' },
  { name: 'sidebar-footer', type: '—', description: '侧栏底部区域。' },
  {
    name: 'navigation-item',
    type: '{ item, label }',
    description: '自定义 RepoListbox 导航项。',
  },
];
</script>

<template>
  <ComponentDocLayout
    title="WebLayout 网页布局"
    summary="带响应式导航侧栏、打开页签和关闭保护的传统网页工作区。"
    description="组件负责展示与交互，页面打开、组件保活和关闭确认由调用方管理。左侧导航基于 RepoListbox；容器变窄时自动切换为可开关抽屉。"
    import-path="import { WebLayout } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
