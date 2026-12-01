<script setup lang="ts">
import {
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
  PaginationRoot,
} from 'reka-ui';
import { computed, ref, useAttrs, watch } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 当前页码。 */
    page?: number;
    /** 非受控模式下的初始页码。 */
    defaultPage?: number;
    /** 数据总条数。 */
    total?: number;
    /** 每页条数。 */
    itemsPerPage?: number;
    /** 当前页两侧保留的页码数量。 */
    siblingCount?: number;
    /** 是否固定显示首尾页并使用省略号。 */
    showEdges?: boolean;
    /** 数据总页数缩小时是否自动移至最后一页。 */
    clampPage?: boolean;
    /** 是否显示第一页和最后一页快捷按钮。 */
    showFirstLast?: boolean;
    /** 是否禁用分页。 */
    disabled?: boolean;
    /** 分页控件的视觉尺寸。 */
    size?: 'sm' | 'md';
    /** 分页导航的无障碍标签。 */
    ariaLabel?: string;
  }>(),
  {
    page: undefined,
    defaultPage: 1,
    total: 0,
    itemsPerPage: 10,
    siblingCount: 1,
    showEdges: true,
    clampPage: false,
    showFirstLast: false,
    disabled: false,
    size: 'md',
    ariaLabel: '分页导航',
  },
);

const emit = defineEmits<{
  'update:page': [value: number];
}>();

const attrs = useAttrs();
const internalPage = ref(props.defaultPage);
const requestedPage = computed(() => props.page ?? internalPage.value);
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / (props.itemsPerPage || 1))));
const rootPage = computed(() => {
  if (!props.clampPage) return requestedPage.value;
  return Math.min(Math.max(requestedPage.value, 1), totalPages.value);
});

watch(
  [requestedPage, totalPages, () => props.clampPage],
  ([page, count, shouldClamp]) => {
    if (!shouldClamp) return;
    const clampedPage = Math.min(Math.max(page, 1), count);
    if (clampedPage === page) return;
    internalPage.value = clampedPage;
    emit('update:page', clampedPage);
  },
  { immediate: true },
);

function updatePage(value: number): void {
  internalPage.value = value;
  emit('update:page', value);
}
</script>

<template>
  <PaginationRoot
    v-slot="{ page: currentPage, pageCount }"
    v-bind="attrs"
    class="repo-pagination"
    :class="`repo-pagination--${props.size}`"
    :aria-label="props.ariaLabel"
    :page="rootPage"
    :items-per-page="props.itemsPerPage"
    :total="props.total"
    :sibling-count="props.siblingCount"
    :show-edges="props.showEdges"
    :disabled="props.disabled"
    @update:page="updatePage"
  >
    <PaginationList v-slot="{ items }" class="repo-pagination__list">
      <PaginationFirst v-if="props.showFirstLast" class="repo-pagination__button">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m7.5 4-4 4 4 4M12.5 4l-4 4 4 4" />
        </svg>
      </PaginationFirst>

      <PaginationPrev class="repo-pagination__button">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m10 4-4 4 4 4" />
        </svg>
      </PaginationPrev>

      <template v-for="(item, index) in items" :key="`${item.type}-${index}`">
        <PaginationListItem
          v-if="item.type === 'page'"
          class="repo-pagination__button repo-pagination__page"
          :value="item.value"
        >
          {{ item.value }}
        </PaginationListItem>
        <PaginationEllipsis v-else class="repo-pagination__ellipsis">
          <span aria-hidden="true">…</span>
        </PaginationEllipsis>
      </template>

      <PaginationNext class="repo-pagination__button">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m6 4 4 4-4 4" />
        </svg>
      </PaginationNext>

      <PaginationLast v-if="props.showFirstLast" class="repo-pagination__button">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3.5 4 4 4-4 4M8.5 4l4 4-4 4" />
        </svg>
      </PaginationLast>
    </PaginationList>

    <slot name="summary" :page="currentPage" :page-count="pageCount" />
  </PaginationRoot>
</template>

<style scoped>
.repo-pagination {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--color-text-secondary);
}

.repo-pagination__list {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.repo-pagination__button {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition:
    border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    background-color var(--duration-fast, 120ms) var(--ease-standard, ease),
    color var(--duration-fast, 120ms) var(--ease-standard, ease);
}

.repo-pagination__button:not(:disabled):hover {
  border-color: var(--color-border-strong);
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-pagination__button:focus-visible {
  z-index: 1;
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-pagination__button[data-selected] {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: var(--font-weight-semibold);
}

.repo-pagination__button:disabled {
  color: var(--color-text-muted);
  cursor: not-allowed;
  opacity: 0.42;
}

.repo-pagination__button svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.repo-pagination__ellipsis {
  display: grid;
  width: 1.75rem;
  height: 2.25rem;
  place-items: center;
  color: var(--color-text-muted);
  user-select: none;
}

.repo-pagination--sm .repo-pagination__button {
  width: 1.875rem;
  height: 1.875rem;
  font-size: var(--font-size-xs);
}

.repo-pagination--sm .repo-pagination__ellipsis {
  width: 1.5rem;
  height: 1.875rem;
}

@media (max-width: 480px) {
  .repo-pagination {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
