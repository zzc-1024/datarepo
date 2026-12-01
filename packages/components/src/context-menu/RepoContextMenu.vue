<script setup lang="ts">
import {
  ContextMenuContent,
  ContextMenuPortal,
  ContextMenuRoot,
  ContextMenuTrigger,
} from 'reka-ui';
import { useAttrs, useSlots } from 'vue';

import RepoContextMenuEntries from './RepoContextMenuEntries.vue';
import type {
  RepoContextMenuCheckboxItem,
  RepoContextMenuEntry,
  RepoContextMenuRadioGroup,
  RepoContextMenuSelectableEntry,
} from './types';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 菜单项数据。 */
    items: RepoContextMenuEntry[];
    /** 受控的打开状态。 */
    open?: boolean;
    /** 是否启用模态菜单。 */
    modal?: boolean;
    /** 菜单阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 是否禁用右键和长按触发。 */
    disabled?: boolean;
    /** 长按打开菜单前的等待时间，单位毫秒。 */
    pressOpenDelay?: number;
    /** 是否在首尾菜单项之间循环键盘焦点。 */
    loop?: boolean;
    /** 与视口边缘之间的碰撞间距。 */
    collisionPadding?: number;
    /** 菜单的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    open: undefined,
    modal: true,
    dir: undefined,
    disabled: false,
    pressOpenDelay: 700,
    loop: true,
    collisionPadding: 8,
    ariaLabel: '上下文菜单',
  },
);

const emit = defineEmits<{
  'update:open': [value: boolean];
  select: [entry: RepoContextMenuSelectableEntry, event: Event];
  'update:checkbox': [entry: RepoContextMenuCheckboxItem, checked: boolean];
  'update:radio': [group: RepoContextMenuRadioGroup, value: string];
}>();

const attrs = useAttrs();
const slots = useSlots();
</script>

<template>
  <ContextMenuRoot
    :open="props.open"
    :modal="props.modal"
    :dir="props.dir"
    :press-open-delay="props.pressOpenDelay"
    @update:open="emit('update:open', $event)"
  >
    <ContextMenuTrigger as-child :disabled="props.disabled">
      <div v-bind="attrs">
        <slot name="trigger" />
      </div>
    </ContextMenuTrigger>

    <ContextMenuPortal>
      <ContextMenuContent
        class="repo-context-menu__content"
        :aria-label="props.ariaLabel"
        :collision-padding="props.collisionPadding"
        :loop="props.loop"
      >
        <RepoContextMenuEntries
          :entries="props.items"
          :select-entry="(entry, event) => emit('select', entry, event)"
          :update-checkbox="(entry, checked) => emit('update:checkbox', entry, checked)"
          :update-radio="(group, value) => emit('update:radio', group, value)"
        >
          <template v-if="slots.item" #item="slotProps">
            <slot name="item" v-bind="slotProps" />
          </template>
        </RepoContextMenuEntries>
      </ContextMenuContent>
    </ContextMenuPortal>
  </ContextMenuRoot>
</template>

<style scoped>
.repo-context-menu__content {
  z-index: 1100;
}
</style>
