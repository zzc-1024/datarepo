<script setup lang="ts">
import {
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRoot,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from 'reka-ui';

defineOptions({ name: 'RepoToaster' });

const props = withDefaults(
  defineProps<{
    /** 聚焦通知区的快捷键。 */
    hotkey?: string[];
    /** 通知区无障碍标签，支持 {hotkey} 占位符。 */
    viewportLabel?: string | ((hotkey: string) => string);
    /** 关闭按钮无障碍标签。 */
    closeLabel?: string;
  }>(),
  {
    hotkey: () => ['F8'],
    viewportLabel: '通知（{hotkey}）',
    closeLabel: '关闭通知',
  },
);

const { toasts } = useToastManager();
</script>

<template>
  <ToastViewport class="repo-toast__viewport" :hotkey="props.hotkey" :label="props.viewportLabel" />
  <ToastRoot
    v-for="toast in toasts"
    :key="toast.id"
    class="repo-toast"
    :class="`repo-toast--${toast.status ?? 'default'}`"
    :toast="toast"
  >
    <span class="repo-toast__status" aria-hidden="true">
      <svg v-if="toast.status === 'loading'" class="repo-toast__spinner" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="7" />
      </svg>
      <svg v-else-if="toast.status === 'success'" viewBox="0 0 20 20">
        <path d="m5 10 3.2 3.2L15 6.5" />
      </svg>
      <svg v-else-if="toast.status === 'error'" viewBox="0 0 20 20">
        <path d="m6 6 8 8M14 6l-8 8" />
      </svg>
      <svg v-else viewBox="0 0 20 20">
        <path d="M10 5.5v5M10 14v.1" />
        <circle cx="10" cy="10" r="7" />
      </svg>
    </span>

    <div class="repo-toast__copy">
      <ToastTitle class="repo-toast__title" />
      <ToastDescription class="repo-toast__description" />
    </div>

    <ToastAction class="repo-toast__action" />
    <ToastClose class="repo-toast__close" :aria-label="props.closeLabel">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="m4 4 8 8M12 4l-8 8" />
      </svg>
    </ToastClose>
  </ToastRoot>
</template>

<style>
.repo-toast__viewport {
  position: fixed;
  z-index: 1300;
  right: 1rem;
  bottom: 1rem;
  display: flex;
  width: min(24rem, calc(100vw - 2rem));
  flex-direction: column;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  list-style: none;
}

.repo-toast__viewport:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 4px;
}

.repo-toast {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  gap: var(--space-3);
  align-items: start;
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-primary);
  border-radius: var(--radius-md);
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-toast);
  color: var(--color-text-primary);
}

.repo-toast[data-state='open'] {
  animation: repo-toast-show var(--duration-normal, 180ms) var(--ease-standard, ease);
}

.repo-toast[data-state='closed'] {
  animation: repo-toast-hide var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-toast[data-limited] {
  opacity: 0;
  pointer-events: none;
}

.repo-toast--success {
  border-left-color: var(--color-primary);
}

.repo-toast--error {
  border-left-color: var(--color-error);
}

.repo-toast--loading {
  border-left-color: var(--color-text-muted);
}

.repo-toast__status {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  place-items: center;
  margin-top: 0.0625rem;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-toast--success .repo-toast__status {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.repo-toast--error .repo-toast__status {
  background: var(--color-error-soft);
  color: var(--color-error);
}

.repo-toast--loading .repo-toast__status {
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.repo-toast__status svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.repo-toast__spinner circle {
  stroke-dasharray: 32 14;
  animation: repo-toast-spin 900ms linear infinite;
}

.repo-toast__copy {
  min-width: 0;
}

.repo-toast__title {
  margin: 0;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  line-height: 1.45;
}

.repo-toast__description {
  margin: 0.25rem 0 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-xs);
  line-height: 1.6;
}

.repo-toast__action {
  align-self: center;
  padding: 0.375rem 0.5rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: var(--font-size-xs);
  cursor: pointer;
}

.repo-toast__action:empty {
  display: none;
}

.repo-toast__close {
  display: grid;
  width: 1.5rem;
  height: 1.5rem;
  place-items: center;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}

.repo-toast__close:hover {
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-toast__close:focus-visible,
.repo-toast__action:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-toast__close svg {
  width: 0.75rem;
  height: 0.75rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.5;
}

@keyframes repo-toast-show {
  from {
    opacity: 0;
    transform: translateY(0.75rem) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes repo-toast-hide {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
    transform: translateX(0.75rem);
  }
}

@keyframes repo-toast-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo-toast[data-state],
  .repo-toast__spinner circle {
    animation: none;
  }
}
</style>
