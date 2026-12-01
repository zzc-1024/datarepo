<script setup lang="ts">
import {
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuItemIndicator,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from 'reka-ui';

import type {
  RepoContextMenuCheckboxItem,
  RepoContextMenuEntry,
  RepoContextMenuItem,
  RepoContextMenuRadioGroup,
  RepoContextMenuRadioItem,
  RepoContextMenuSelectableEntry,
  RepoContextMenuSubmenu,
} from './types';

defineOptions({ name: 'RepoContextMenuEntries' });

const props = defineProps<{
  /** 要渲染的菜单项。 */
  entries: RepoContextMenuEntry[];
  /** 将选择结果传回顶层菜单。 */
  selectEntry: (entry: RepoContextMenuSelectableEntry, event: Event) => void;
  /** 将勾选结果传回顶层菜单。 */
  updateCheckbox: (entry: RepoContextMenuCheckboxItem, checked: boolean) => void;
  /** 将单选结果传回顶层菜单。 */
  updateRadio: (group: RepoContextMenuRadioGroup, value: string) => void;
}>();

const slots = defineSlots<{
  item?: (props: { item: RepoContextMenuItem | RepoContextMenuSubmenu }) => unknown;
}>();

function selectItem(entry: RepoContextMenuItem | RepoContextMenuSubmenu, event: Event): void {
  if (entry.keepOpen) event.preventDefault();
  props.selectEntry(entry, event);
}

function selectCheckbox(entry: RepoContextMenuCheckboxItem, event: Event): void {
  if (entry.keepOpen) event.preventDefault();
  props.selectEntry(entry, event);
}

function selectRadio(entry: RepoContextMenuRadioItem, event: Event): void {
  if (entry.keepOpen) event.preventDefault();
  props.selectEntry(entry, event);
}
</script>

<template>
  <template v-for="entry in entries" :key="entry.id">
    <ContextMenuLabel v-if="entry.type === 'label'" class="repo-context-menu__label">
      {{ entry.label }}
    </ContextMenuLabel>

    <ContextMenuSeparator
      v-else-if="entry.type === 'separator'"
      class="repo-context-menu__separator"
    />

    <ContextMenuSub v-else-if="entry.type === 'submenu'">
      <ContextMenuSubTrigger
        class="repo-context-menu__item"
        :disabled="entry.disabled"
        :text-value="entry.label"
      >
        <slot v-if="slots.item" name="item" :item="entry" />
        <template v-else>
          <span class="repo-context-menu__item-label">{{ entry.label }}</span>
          <svg class="repo-context-menu__chevron" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m6 3.5 4.5 4.5L6 12.5" />
          </svg>
        </template>
      </ContextMenuSubTrigger>
      <ContextMenuPortal>
        <ContextMenuSubContent
          class="repo-context-menu__content repo-context-menu__content--submenu"
          :side-offset="4"
          :collision-padding="8"
        >
          <RepoContextMenuEntries
            :entries="entry.children"
            :select-entry="props.selectEntry"
            :update-checkbox="props.updateCheckbox"
            :update-radio="props.updateRadio"
          >
            <template v-if="slots.item" #item="slotProps">
              <slot name="item" v-bind="slotProps" />
            </template>
          </RepoContextMenuEntries>
        </ContextMenuSubContent>
      </ContextMenuPortal>
    </ContextMenuSub>

    <ContextMenuCheckboxItem
      v-else-if="entry.type === 'checkbox'"
      class="repo-context-menu__item"
      :disabled="entry.disabled"
      :model-value="entry.checked"
      :text-value="entry.label"
      @select="selectCheckbox(entry, $event)"
      @update:model-value="props.updateCheckbox(entry, $event)"
    >
      <span class="repo-context-menu__indicator" aria-hidden="true">
        <ContextMenuItemIndicator>
          <svg v-if="entry.checked === 'indeterminate'" viewBox="0 0 16 16">
            <path d="M4 8h8" />
          </svg>
          <svg v-else viewBox="0 0 16 16">
            <path d="m3.5 8 3 3 6-6" />
          </svg>
        </ContextMenuItemIndicator>
      </span>
      <span class="repo-context-menu__item-label">{{ entry.label }}</span>
      <span v-if="entry.shortcut" class="repo-context-menu__shortcut">{{ entry.shortcut }}</span>
    </ContextMenuCheckboxItem>

    <ContextMenuRadioGroup
      v-else-if="entry.type === 'radio'"
      :model-value="entry.value"
      @update:model-value="props.updateRadio(entry, String($event))"
    >
      <ContextMenuRadioItem
        v-for="option in entry.items"
        :key="option.value"
        class="repo-context-menu__item"
        :disabled="option.disabled"
        :text-value="option.label"
        :value="option.value"
        @select="selectRadio(option, $event)"
      >
        <span class="repo-context-menu__indicator" aria-hidden="true">
          <ContextMenuItemIndicator>
            <span class="repo-context-menu__radio-dot"></span>
          </ContextMenuItemIndicator>
        </span>
        <span class="repo-context-menu__item-label">{{ option.label }}</span>
      </ContextMenuRadioItem>
    </ContextMenuRadioGroup>

    <ContextMenuItem
      v-else
      class="repo-context-menu__item"
      :class="{ 'repo-context-menu__item--danger': entry.danger }"
      :disabled="entry.disabled"
      :text-value="entry.label"
      @select="selectItem(entry, $event)"
    >
      <slot v-if="slots.item" name="item" :item="entry" />
      <template v-else>
        <span class="repo-context-menu__item-label">{{ entry.label }}</span>
        <span v-if="entry.shortcut" class="repo-context-menu__shortcut">{{ entry.shortcut }}</span>
      </template>
    </ContextMenuItem>
  </template>
</template>

<style>
.repo-context-menu__content {
  z-index: 1100;
  min-width: 14rem;
  max-height: min(24rem, var(--reka-context-menu-content-available-height, 24rem));
  overflow-y: auto;
  padding: var(--space-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-popover);
  color: var(--color-text-primary);
  transform-origin: var(--reka-context-menu-content-transform-origin);
}

.repo-context-menu__content[data-state='open'] {
  animation: repo-context-menu-show var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-context-menu__content--submenu {
  min-width: 12rem;
}

.repo-context-menu__item {
  display: flex;
  min-height: 2.125rem;
  align-items: center;
  gap: var(--space-2);
  padding: 0.4375rem 0.625rem;
  border-radius: var(--radius-sm);
  outline: none;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  line-height: 1.35;
  cursor: default;
  user-select: none;
}

.repo-context-menu__item[data-highlighted] {
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.repo-context-menu__item[data-disabled] {
  color: var(--color-text-muted);
  cursor: not-allowed;
  opacity: 0.55;
}

.repo-context-menu__item--danger {
  color: var(--color-error);
}

.repo-context-menu__item--danger[data-highlighted] {
  background: var(--color-error-soft);
  color: var(--color-error);
}

.repo-context-menu__item-label {
  min-width: 0;
  flex: 1;
}

.repo-context-menu__shortcut {
  margin-left: var(--space-4);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
}

.repo-context-menu__indicator {
  display: grid;
  width: 1rem;
  height: 1rem;
  place-items: center;
  flex: 0 0 auto;
}

.repo-context-menu__indicator svg {
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.repo-context-menu__radio-dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 50%;
  background: currentColor;
}

.repo-context-menu__chevron {
  width: 0.875rem;
  height: 0.875rem;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.repo-context-menu__label {
  padding: 0.5rem 0.625rem 0.375rem;
  color: var(--color-text-muted);
  font-size: 0.6875rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.06em;
  line-height: 1.4;
  text-transform: uppercase;
}

.repo-context-menu__separator {
  height: 1px;
  margin: var(--space-1);
  background: var(--color-border);
}

@keyframes repo-context-menu-show {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo-context-menu__content[data-state] {
    animation: none;
  }
}
</style>
