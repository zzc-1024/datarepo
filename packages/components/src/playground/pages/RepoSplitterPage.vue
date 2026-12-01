<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'splitter/workspace.vue',
    '工作区分栏',
    '拖动中央手柄调整资源管理器与编辑器，布局同时可通过 autoSaveId 持久化。',
  ),
  createExample(
    'splitter/collapsible.vue',
    '纵向与可折叠面板',
    '纵向分栏支持键盘和指针调整，底部检查面板可通过插槽操作折叠状态。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'direction',
    type: "'horizontal' | 'vertical'",
    description: 'RepoSplitter 面板排列方向。',
  },
  { name: 'id', type: 'string', description: 'RepoSplitter 的稳定标识。' },
  { name: 'autoSaveId', type: 'string', description: 'RepoSplitter 自动保存布局的唯一标识。' },
  {
    name: 'keyboardResizeBy',
    type: 'number',
    description: 'RepoSplitter 键盘调整时的步长。',
    defaultValue: '10',
  },
  {
    name: 'storage',
    type: 'RepoSplitterStorage',
    description: 'RepoSplitter 自定义布局存储。',
    defaultValue: 'localStorage',
  },
  { name: 'Panel.defaultSize', type: 'number', description: 'RepoSplitterPanel 的初始尺寸。' },
  {
    name: 'Panel.minSize / maxSize',
    type: 'number',
    description: 'RepoSplitterPanel 的最小和最大尺寸。',
    defaultValue: '10 / 100',
  },
  {
    name: 'Panel.collapsible',
    type: 'boolean',
    description: 'RepoSplitterPanel 是否可折叠。',
    defaultValue: 'false',
  },
  { name: 'Panel.collapsedSize', type: 'number', description: 'RepoSplitterPanel 折叠后的尺寸。' },
  {
    name: 'Panel.sizeUnit',
    type: "'%' | 'px'",
    description: 'RepoSplitterPanel 尺寸约束单位。',
    defaultValue: "'%'",
  },
  {
    name: 'Handle.disabled',
    type: 'boolean',
    description: 'RepoSplitterHandle 是否禁用调整。',
    defaultValue: 'false',
  },
  {
    name: 'Handle.hitAreaMargins',
    type: '{ coarse, fine }',
    description: 'RepoSplitterHandle 的额外指针命中范围。',
  },
  { name: 'Handle.ariaLabel', type: 'string', description: 'RepoSplitterHandle 的无障碍标签。' },
];

const events: ReferenceItem[] = [
  {
    name: 'layout',
    type: '(value: number[]) => void',
    description: 'RepoSplitter 布局变化时触发。',
  },
  {
    name: 'resize',
    type: '(size, previousSize) => void',
    description: 'RepoSplitterPanel 尺寸变化时触发。',
  },
  {
    name: 'collapse / expand',
    type: '() => void',
    description: 'RepoSplitterPanel 折叠或展开时触发。',
  },
  {
    name: 'dragging',
    type: '(value: boolean) => void',
    description: 'RepoSplitterHandle 开始或结束拖动时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'default', type: '{ layout }', description: 'RepoSplitter 内部放置面板与手柄。' },
  {
    name: 'Panel.default',
    type: '{ isCollapsed, collapse, expand, resize }',
    description: '面板内容和命令式状态操作。',
  },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoSplitter 分割面板"
    summary="用可拖动、可键盘操作的手柄调整相邻面板尺寸。"
    description="RepoSplitter 采用复合组件 API，将布局尺寸、最小值、折叠状态与拖动事件交给 Reka UI 管理，视图层只负责面板内容和手柄样式。"
    import-path="import { RepoSplitter, RepoSplitterHandle, RepoSplitterPanel } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
