<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample('slider/volume.vue', '音量控制', '单滑块展示连续值，并同步静音图标与百分比输出。'),
  createExample(
    'slider/range.vue',
    '价格区间与纵向滑块',
    '多滑块支持最小间隔，纵向滑块适合温度或音量等空间受限场景。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'number[] | null', description: '受控数值列表；多个值表示区间。' },
  { name: 'defaultValue', type: 'number[]', description: '非受控初始值。', defaultValue: '[0]' },
  {
    name: 'min / max / step',
    type: 'number',
    description: '数值范围与调整步长。',
    defaultValue: '0 / 100 / 1',
  },
  {
    name: 'minStepsBetweenThumbs',
    type: 'number',
    description: '多个滑块之间的最小步数。',
    defaultValue: '0',
  },
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    description: '滑块方向。',
    defaultValue: "'horizontal'",
  },
  {
    name: 'dir / inverted',
    type: "'ltr' | 'rtl' / boolean",
    description: '阅读方向与是否反向显示。',
  },
  {
    name: 'thumbAlignment',
    type: "'contain' | 'overflow'",
    description: '滑块是否受轨道边界限制。',
    defaultValue: "'contain'",
  },
  { name: 'disabled', type: 'boolean', description: '是否禁用全部交互。', defaultValue: 'false' },
  {
    name: 'ariaLabel',
    type: 'string',
    description: '滑块的无障碍名称。',
    defaultValue: "'数值调节'",
  },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: number[] | undefined) => void',
    description: '拖动或键盘调整时持续触发。',
  },
  {
    name: 'valueCommit',
    type: '(value: number[]) => void',
    description: '一次交互完成后触发，适合持久化。',
  },
];

const slots: ReferenceItem[] = [];
</script>

<template>
  <ComponentDocLayout
    title="RepoSlider 滑块"
    summary="连续值、离散步进和区间选择的可访问数值控件。"
    description="RepoSlider 继承 Reka Slider 的多滑块、方向、触控和键盘交互，并统一轨道、范围与滑块视觉。"
    import-path="import { RepoSlider } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
