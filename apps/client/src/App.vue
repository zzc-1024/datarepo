<script setup lang="ts">
import { useLayoutManager } from '@/layouts/layoutManager';

const { activeLayout } = useLayoutManager();
</script>

<template>
  <component :is="activeLayout.component" :key="activeLayout.id" />
</template>
