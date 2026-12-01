<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'toggle/editor.vue',
    '富文本工具按钮',
    '三个独立 Toggle 控制文本样式，并使用 default 与 soft 两种激活表现。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'boolean | null', description: '受控按压状态。' },
  {
    name: 'defaultValue',
    type: 'boolean',
    description: '非受控初始按压状态。',
    defaultValue: 'false',
  },
  { name: 'disabled', type: 'boolean', description: '是否禁止切换。', defaultValue: 'false' },
  { name: 'ariaLabel', type: 'string', description: '按钮的无障碍名称。' },
  { name: 'size', type: "'sm' | 'md'", description: '按钮尺寸。', defaultValue: "'md'" },
  {
    name: 'variant',
    type: "'default' | 'soft'",
    description: '激活态视觉语义。',
    defaultValue: "'default'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: boolean) => void',
    description: '按压状态变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'default', type: '{ pressed }', description: '按钮内容，可根据按压状态调整图标。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoToggle 切换按钮"
    summary="表示某个独立工具或格式是否处于按压状态。"
    description="RepoToggle 保留 Reka Toggle 的 aria-pressed 和键盘语义，并提供按钮尺寸、聚焦与软色激活样式。"
    import-path="import { RepoToggle } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
