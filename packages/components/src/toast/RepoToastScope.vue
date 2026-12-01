<script setup lang="ts">
import type { UseToastManagerReturn } from 'reka-ui';
import { useToastManager } from 'reka-ui';

defineOptions({ name: 'RepoToastScope' });

const toast = useToastManager();

defineSlots<{
  default?: (props: { toast: UseToastManagerReturn }) => unknown;
}>();
</script>

<template>
  <slot :toast="toast" />
</template>
