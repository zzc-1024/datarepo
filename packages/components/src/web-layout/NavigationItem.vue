<script setup lang="ts">
import type { WebLayoutNavigationItem } from './types';

defineProps<{
  /** 当前导航项 */
  item: WebLayoutNavigationItem;
  /** 导航项显示文本 */
  label: string;
}>();
</script>

<template>
  <span class="web-layout-navigation-item">
    <span v-if="item.icon" class="web-layout-navigation-item__icon" aria-hidden="true">
      <svg v-if="item.icon.type === 'svg'" viewBox="0 0 24 24">
        <path v-for="(pathData, index) in item.icon.paths" :key="index" :d="pathData" />
      </svg>
      <img v-else :src="item.icon.src" alt="" />
    </span>
    <span class="web-layout-navigation-item__label">{{ label }}</span>
  </span>
</template>

<style scoped>
.web-layout-navigation-item {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: var(--space-3);
}

.web-layout-navigation-item__icon {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
}

.web-layout-navigation-item__icon svg,
.web-layout-navigation-item__icon img {
  width: 100%;
  height: 100%;
}

.web-layout-navigation-item__icon svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.web-layout-navigation-item__icon img {
  object-fit: contain;
}

.web-layout-navigation-item__label {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
