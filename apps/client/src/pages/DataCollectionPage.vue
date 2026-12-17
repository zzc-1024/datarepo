<script setup lang="ts">
import { RepoButton, RepoTabs, type RepoTabItem } from '@repo/components';
import { useI18n } from '@repo/composables';
import { ref } from 'vue';

const { t } = useI18n();
const activeTab = ref('tasks');

const tabs = ref<RepoTabItem[]>([
  { value: 'tasks', label: t.value('data_collection.tasks') },
  { value: 'records', label: t.value('data_collection.records') },
  { value: 'sources', label: t.value('data_collection.sources') },
]);

// TODO(业务负责成员): 在这里实现数据采集任务列表、采集记录和执行状态。
</script>

<template>
  <section class="data-collection-page">
    <header class="data-collection-page__header">
      <div>
        <h1>{{ t('navigation.data_collection') }}</h1>
        <p>{{ t('data_collection.description') }}</p>
      </div>
      <RepoButton variant="solid" tone="primary" @click="() => undefined">
        {{ t('data_collection.create_task') }}
      </RepoButton>
    </header>

    <RepoTabs
      v-model="activeTab"
      class="data-collection-tabs"
      :items="tabs"
      :aria-label="t('navigation.data_collection')"
    >
      <template #content="{ item }">
        <article v-if="item.value === 'tasks'" class="placeholder-panel">
          <h2>{{ t('data_collection.tasks') }}</h2>
          <p>{{ t('data_collection.task_placeholder') }}</p>
        </article>
        <article v-else-if="item.value === 'records'" class="placeholder-panel">
          <h2>{{ t('data_collection.records') }}</h2>
          <p>{{ t('data_collection.record_placeholder') }}</p>
        </article>
        <article v-else class="placeholder-panel">
          <h2>{{ t('data_collection.sources') }}</h2>
          <p>{{ t('data_collection.source_placeholder') }}</p>
        </article>
      </template>
    </RepoTabs>
  </section>
</template>

<style scoped>
.data-collection-page {
  height: 100%;
  box-sizing: border-box;
  padding: var(--space-6);
  overflow: auto;
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.data-collection-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

h1,
h2,
p {
  margin: 0;
}

h1 {
  font-size: var(--font-size-lg);
}

.data-collection-page__header p {
  margin-top: var(--space-2);
  color: var(--color-text-muted);
}

.data-collection-tabs {
  margin-top: var(--space-5);
}

.placeholder-panel {
  min-height: 160px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface-raised);
  padding: var(--space-5);
}

.placeholder-panel h2 {
  font-size: var(--font-size-md);
}

.placeholder-panel p {
  margin-top: var(--space-3);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

@media (max-width: 480px) {
  .data-collection-page {
    padding: var(--space-4);
  }

  .data-collection-page__header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
