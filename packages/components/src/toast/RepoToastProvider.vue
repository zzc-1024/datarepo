<script setup lang="ts">
import type { GlobalToastManager } from 'reka-ui';
import { ToastProvider } from 'reka-ui';

import RepoToaster from './RepoToaster.vue';
import RepoToastScope from './RepoToastScope.vue';

defineOptions({ name: 'RepoToastProvider' });

const props = withDefaults(
  defineProps<{
    /** 单条通知的无障碍名称。 */
    label?: string;
    /** 通知默认停留时间。 */
    duration?: number;
    /** 是否禁用滑动关闭。 */
    disableSwipe?: boolean;
    /** 滑动关闭方向。 */
    swipeDirection?: 'up' | 'down' | 'left' | 'right';
    /** 触发关闭所需滑动距离。 */
    swipeThreshold?: number;
    /** 同时展示的通知上限。 */
    limit?: number;
    /** 可在组件外部调用的通知管理器。 */
    toastManager?: GlobalToastManager;
    /** 聚焦通知区的快捷键。 */
    viewportHotkey?: string[];
    /** 通知区无障碍标签。 */
    viewportLabel?: string | ((hotkey: string) => string);
  }>(),
  {
    label: '通知',
    duration: 5000,
    disableSwipe: false,
    swipeDirection: 'right',
    swipeThreshold: 50,
    limit: 3,
    toastManager: undefined,
    viewportHotkey: () => ['F8'],
    viewportLabel: '通知（{hotkey}）',
  },
);
</script>

<template>
  <ToastProvider
    :label="props.label"
    :duration="props.duration"
    :disable-swipe="props.disableSwipe"
    :swipe-direction="props.swipeDirection"
    :swipe-threshold="props.swipeThreshold"
    :limit="props.limit"
    :toast-manager="props.toastManager"
  >
    <RepoToastScope v-slot="{ toast }">
      <slot :toast="toast" />
    </RepoToastScope>
    <RepoToaster :hotkey="props.viewportHotkey" :viewport-label="props.viewportLabel" />
  </ToastProvider>
</template>
