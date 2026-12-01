<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'toast/manager.vue',
    '成功、错误与操作通知',
    '作用域插槽提供 toast 管理器，演示状态图标、关闭、撤销动作和 F8 快捷键。',
  ),
  createExample(
    'toast/promise.vue',
    '异步任务通知',
    'toast.promise 自动从 loading 过渡到 success，并限制同时展示数量。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'label',
    type: 'string',
    description: '每条通知的屏幕阅读器标签。',
    defaultValue: "'通知'",
  },
  {
    name: 'duration',
    type: 'number',
    description: '默认停留时间，毫秒；0 或 Infinity 常驻。',
    defaultValue: '5000',
  },
  { name: 'limit', type: 'number', description: '同时展示上限。', defaultValue: '3' },
  {
    name: 'disableSwipe',
    type: 'boolean',
    description: '是否禁止滑动关闭。',
    defaultValue: 'false',
  },
  {
    name: 'swipeDirection',
    type: "'up' | 'down' | 'left' | 'right'",
    description: '触发关闭的滑动方向。',
    defaultValue: "'right'",
  },
  {
    name: 'viewportHotkey',
    type: 'string[]',
    description: '聚焦通知区的快捷键。',
    defaultValue: "['F8']",
  },
  {
    name: 'toastManager',
    type: 'GlobalToastManager',
    description: '供组件外部调用的 createRepoToastManager 实例。',
  },
];

const events: ReferenceItem[] = [];

const slots: ReferenceItem[] = [
  {
    name: 'default',
    type: '{ toast }',
    description: 'Provider 作用域；toast 提供 add、update、close 和 promise。',
  },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoToast 通知"
    summary="简短、临时且可暂停计时的状态反馈通知。"
    description="RepoToastProvider 基于 Reka Toast，统一 Provider、Manager 作用域、Viewport 和通知视图；通知可由按钮、Promise 或应用外部管理器触发。"
    import-path="import { RepoToastProvider, useRepoToast } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
