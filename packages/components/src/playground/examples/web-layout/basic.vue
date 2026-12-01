<script setup lang="ts">
import { WebLayout } from '@repo/components';
import type { WebLayoutNavigationItem, WebLayoutPage, WebLayoutValue } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'WebLayoutBasicExample' });

const navigationItems: WebLayoutNavigationItem[] = [
  {
    value: 'home',
    label: '工作台',
    icon: {
      type: 'svg',
      paths: ['M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z'],
    },
  },
  {
    value: 'reports',
    label: '数据报表',
    icon: {
      type: 'svg',
      paths: ['M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7'],
    },
  },
  {
    value: 'settings',
    label: '系统设置',
    icon: {
      type: 'svg',
      paths: ['M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', 'M4 12h16M12 4v16'],
    },
  },
];
const openPages = ref<WebLayoutPage[]>([{ value: 'home', label: '工作台' }]);
const activePage = ref<WebLayoutValue>('home');

function openPage(value: WebLayoutValue): void {
  const item = navigationItems.find((candidate) => candidate.value === value);
  if (!item) return;

  if (!openPages.value.some((page) => page.value === value)) {
    openPages.value.push({ value, label: item.label });
  }
  activePage.value = value;
}

function closePage(value: WebLayoutValue): void {
  if (openPages.value.length <= 1) return;

  const index = openPages.value.findIndex((page) => page.value === value);
  if (index === -1) return;

  openPages.value.splice(index, 1);
  if (activePage.value === value) {
    activePage.value =
      openPages.value[Math.min(index, openPages.value.length - 1)]?.value ??
      openPages.value[0]!.value;
  }
}
</script>

<template>
  <div class="web-layout-example">
    <WebLayout
      :navigation-items="navigationItems"
      :open-pages="openPages"
      :active-page="activePage"
      @navigate="openPage"
      @activate-page="activePage = $event"
      @close-page="closePage"
    >
      <template #sidebar-header>
        <strong>示例控制台</strong>
      </template>

      <div class="example-pages">
        <section
          v-for="page in openPages"
          v-show="page.value === activePage"
          :key="page.value"
          class="example-page"
        >
          <span>当前页面</span>
          <h4>{{ page.label }}</h4>
          <p>切换其他页面后，这里的组件实例仍会保留。</p>
        </section>
      </div>
    </WebLayout>
  </div>
</template>

<style scoped>
.web-layout-example {
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

.example-pages,
.example-page {
  height: 100%;
}

.example-page {
  padding: 28px;
  background: var(--color-surface);
}

.example-page span {
  color: var(--color-primary-hover);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.example-page h4 {
  margin: 10px 0 6px;
  color: var(--color-text-primary);
  font-size: 20px;
}

.example-page p {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
}
</style>
