<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui';
import { computed, useAttrs, useSlots } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控的打开状态；未传入时组件自行管理。 */
    open?: boolean;
    /** 非受控模式下的初始打开状态。 */
    defaultOpen?: boolean;
    /** 对话框标题，同时作为屏幕阅读器标题。 */
    title: string;
    /** 对话框辅助说明。 */
    description?: string;
    /** 对话框宽度。 */
    size?: 'sm' | 'md' | 'lg';
    /** 对话框强调语义。 */
    tone?: 'default' | 'danger';
    /** 是否启用模态行为并限制外部交互。 */
    modal?: boolean;
    /** 是否显示右上角关闭按钮。 */
    showClose?: boolean;
    /** 右上角关闭按钮的无障碍标签。 */
    closeLabel?: string;
  }>(),
  {
    open: undefined,
    defaultOpen: false,
    description: '',
    size: 'md',
    tone: 'default',
    modal: true,
    showClose: true,
    closeLabel: '关闭对话框',
  },
);

const emit = defineEmits<{
  'update:open': [value: boolean];
}>();

const attrs = useAttrs();
const slots = useSlots();
const hasDescription = computed(() => Boolean(props.description.trim() || slots.description));
const contentAttrs = computed<Record<string, unknown>>(() => {
  const forwarded = { ...attrs };
  if (
    !hasDescription.value &&
    !Object.prototype.hasOwnProperty.call(forwarded, 'aria-describedby')
  ) {
    forwarded['aria-describedby'] = undefined;
  }
  return forwarded;
});

function updateOpen(value: boolean): void {
  emit('update:open', value);
}
</script>

<template>
  <DialogRoot
    v-slot="{ close, open: isOpen }"
    :open="props.open"
    :default-open="props.defaultOpen"
    :modal="props.modal"
    @update:open="updateOpen"
  >
    <DialogTrigger v-if="slots.trigger" as-child>
      <slot name="trigger" :open="isOpen" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay class="repo-dialog__overlay" />
      <DialogContent
        v-bind="contentAttrs"
        class="repo-dialog__content"
        :class="[
          `repo-dialog__content--${props.size}`,
          { 'repo-dialog__content--danger': props.tone === 'danger' },
        ]"
      >
        <header
          class="repo-dialog__header"
          :class="{ 'repo-dialog__header--with-icon': slots.icon }"
        >
          <div v-if="slots.icon" class="repo-dialog__icon">
            <slot name="icon" />
          </div>
          <div class="repo-dialog__heading">
            <DialogTitle class="repo-dialog__title">
              <slot name="title">{{ props.title }}</slot>
            </DialogTitle>
            <DialogDescription v-if="hasDescription" class="repo-dialog__description">
              <slot name="description">{{ props.description }}</slot>
            </DialogDescription>
          </div>
          <DialogClose v-if="props.showClose" as-child>
            <button class="repo-dialog__close" type="button" :aria-label="props.closeLabel">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" />
              </svg>
            </button>
          </DialogClose>
        </header>

        <div class="repo-dialog__body">
          <slot :close="close" />
        </div>

        <footer v-if="slots.footer" class="repo-dialog__footer">
          <slot name="footer" :close="close" />
        </footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.repo-dialog__overlay {
  position: fixed;
  z-index: 1000;
  inset: 0;
  background: var(--color-overlay);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

.repo-dialog__overlay[data-state='open'] {
  animation: repo-dialog-overlay-show var(--duration-normal, 180ms) var(--ease-standard, ease);
}

.repo-dialog__overlay[data-state='closed'] {
  animation: repo-dialog-overlay-hide var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-dialog__content {
  position: fixed;
  z-index: 1001;
  top: 50%;
  left: 50%;
  display: flex;
  width: min(calc(100vw - 2rem), var(--repo-dialog-width));
  max-height: min(44rem, calc(100dvh - 2rem));
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  outline: none;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-dialog);
  color: var(--color-text-primary);
  transform: translate(-50%, -50%);
}

.repo-dialog__content--sm {
  --repo-dialog-width: 25rem;
}

.repo-dialog__content--md {
  --repo-dialog-width: 34rem;
}

.repo-dialog__content--lg {
  --repo-dialog-width: 44rem;
}

.repo-dialog__content[data-state='open'] {
  animation: repo-dialog-content-show var(--duration-normal, 180ms) var(--ease-standard, ease);
}

.repo-dialog__content[data-state='closed'] {
  animation: repo-dialog-content-hide var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-dialog__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--space-3);
  align-items: start;
  padding: var(--space-5) var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.repo-dialog__header--with-icon {
  grid-template-columns: auto minmax(0, 1fr) auto;
}

.repo-dialog__icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  flex: 0 0 auto;
  border-radius: var(--radius-md);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-dialog__icon :deep(svg) {
  width: 1.25rem;
  height: 1.25rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.repo-dialog__content--danger .repo-dialog__icon {
  background: var(--color-error-soft);
  color: var(--color-error);
}

.repo-dialog__heading {
  min-width: 0;
}

.repo-dialog__title {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 1rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -0.015em;
  line-height: 1.4;
}

.repo-dialog__description {
  margin: 0.375rem 0 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  line-height: 1.65;
}

.repo-dialog__close {
  display: grid;
  width: 2rem;
  height: 2rem;
  margin: -0.375rem -0.375rem 0 0;
  place-items: center;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    color var(--duration-fast, 120ms) var(--ease-standard, ease),
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-dialog__close:hover {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-dialog__close:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-dialog__close svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.6;
}

.repo-dialog__body {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--space-6);
  color: var(--color-text-secondary);
  font-size: var(--font-size-md);
  line-height: 1.7;
}

.repo-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

@keyframes repo-dialog-overlay-show {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes repo-dialog-overlay-hide {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

@keyframes repo-dialog-content-show {
  from {
    opacity: 0;
    transform: translate(-50%, calc(-50% + 0.5rem)) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes repo-dialog-content-hide {
  from {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 0;
    transform: translate(-50%, calc(-50% + 0.25rem)) scale(0.985);
  }
}

@media (max-width: 480px) {
  .repo-dialog__content {
    width: calc(100vw - 1.5rem);
    max-height: calc(100dvh - 1.5rem);
  }

  .repo-dialog__header,
  .repo-dialog__body {
    padding-inline: var(--space-4);
  }

  .repo-dialog__header {
    padding-block: var(--space-4);
  }

  .repo-dialog__body {
    padding-block: var(--space-5);
  }

  .repo-dialog__footer {
    padding: var(--space-3) var(--space-4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo-dialog__overlay[data-state],
  .repo-dialog__content[data-state] {
    animation: none;
  }
}
</style>
