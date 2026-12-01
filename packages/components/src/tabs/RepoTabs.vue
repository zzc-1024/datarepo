<script setup lang="ts">
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import { useAttrs } from 'vue';

export interface RepoTabItem {
  /** 标签页唯一值。 */
  value: string | number;
  /** 标签页标题。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 标签页定义。 */
    items: RepoTabItem[];
    /** 受控当前标签。 */
    modelValue?: string | number;
    /** 非受控初始标签。 */
    defaultValue?: string | number;
    /** 布局方向。 */
    orientation?: 'horizontal' | 'vertical';
    /** 阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 自动或手动激活。 */
    activationMode?: 'automatic' | 'manual';
    /** 标签列表键盘是否循环。 */
    loop?: boolean;
    /** 未激活面板是否卸载。 */
    unmountOnHide?: boolean;
    /** 标签列表无障碍名称。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    orientation: 'horizontal',
    dir: undefined,
    activationMode: 'automatic',
    loop: true,
    unmountOnHide: true,
    ariaLabel: '标签页',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
}>();

const attrs = useAttrs();
</script>

<template>
  <TabsRoot
    v-bind="attrs"
    class="repo-tabs"
    :model-value="props.modelValue"
    :default-value="props.defaultValue ?? props.items[0]?.value"
    :orientation="props.orientation"
    :dir="props.dir"
    :activation-mode="props.activationMode"
    :unmount-on-hide="props.unmountOnHide"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <TabsList class="repo-tabs__list" :aria-label="props.ariaLabel" :loop="props.loop">
      <TabsTrigger
        v-for="item in props.items"
        :key="item.value"
        class="repo-tabs__trigger"
        :value="item.value"
        :disabled="item.disabled"
      >
        <slot name="trigger" :item="item">
          {{ item.label }}
        </slot>
      </TabsTrigger>
      <TabsIndicator class="repo-tabs__indicator" />
    </TabsList>

    <TabsContent
      v-for="item in props.items"
      :key="item.value"
      class="repo-tabs__content"
      :value="item.value"
    >
      <slot name="content" :item="item" />
    </TabsContent>
  </TabsRoot>
</template>

<style scoped>
.repo-tabs {
  width: 100%;
}

.repo-tabs__list {
  position: relative;
  display: flex;
  border-bottom: 1px solid var(--color-border);
}

.repo-tabs[data-orientation='vertical'] {
  display: grid;
  grid-template-columns: 11rem minmax(0, 1fr);
}

.repo-tabs[data-orientation='vertical'] .repo-tabs__list {
  flex-direction: column;
  border-right: 1px solid var(--color-border);
  border-bottom: 0;
}

.repo-tabs__trigger {
  position: relative;
  display: inline-flex;
  min-height: 2.5rem;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 0.625rem 0.875rem;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.repo-tabs[data-orientation='vertical'] .repo-tabs__trigger {
  justify-content: flex-start;
}

.repo-tabs__trigger:hover:not([data-disabled]) {
  color: var(--color-text-primary);
}

.repo-tabs__trigger[data-state='active'] {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}

.repo-tabs__trigger:focus-visible {
  box-shadow: inset 0 0 0 2px var(--color-focus);
  border-radius: var(--radius-sm);
}

.repo-tabs__trigger[data-disabled] {
  cursor: not-allowed;
  opacity: 0.45;
}

.repo-tabs__indicator {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: var(--reka-tabs-indicator-size);
  height: 2px;
  background: var(--color-primary);
  transform: translateX(var(--reka-tabs-indicator-position));
  transition:
    width var(--duration-normal, 180ms) var(--ease-standard, ease),
    transform var(--duration-normal, 180ms) var(--ease-standard, ease);
}

.repo-tabs[data-orientation='vertical'] .repo-tabs__indicator {
  top: 0;
  right: -1px;
  bottom: auto;
  left: auto;
  width: 2px;
  height: var(--reka-tabs-indicator-size);
  transform: translateY(var(--reka-tabs-indicator-position));
}

.repo-tabs__content {
  padding: var(--space-5);
  outline: none;
}

.repo-tabs__content:focus-visible {
  box-shadow: inset 0 0 0 2px var(--color-focus);
}

@media (max-width: 480px) {
  .repo-tabs[data-orientation='vertical'] {
    grid-template-columns: 8rem minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo-tabs__indicator {
    transition: none;
  }
}
</style>
