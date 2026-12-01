<script setup lang="ts">
import { RepoEditable } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoEditableProfileExample' });

const workspaceName = ref('北极星产品团队');
const savedMessage = ref('尚未修改');

function handleSubmit(value: string | null | undefined): void {
  savedMessage.value = value ? `已保存：${value}` : '名称已清空';
}
</script>

<template>
  <div class="profile-stage">
    <div class="profile-card">
      <span class="profile-avatar" aria-hidden="true">N</span>
      <div class="profile-copy">
        <RepoEditable
          v-model="workspaceName"
          label="工作区名称"
          submit-mode="both"
          aria-label="编辑工作区名称"
          @submit="handleSubmit"
        >
          <template #hint>
            <span class="editable-hint">输入名称后按 Enter，或点击其他区域即可保存。</span>
          </template>
        </RepoEditable>
      </div>
    </div>
    <p class="save-status" aria-live="polite">{{ savedMessage }}</p>
  </div>
</template>

<style scoped>
.profile-stage {
  display: grid;
  min-height: 250px;
  place-items: center;
  align-content: center;
  gap: 14px;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: linear-gradient(135deg, var(--color-surface-muted), var(--color-surface));
}

.profile-card {
  display: flex;
  width: min(100%, 520px);
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-avatar {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  flex: 0 0 auto;
  border-radius: 8px;
  background: var(--color-primary-hover);
  color: var(--color-on-primary);
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 600;
}

.profile-copy {
  min-width: 0;
  flex: 1;
}

.editable-hint {
  color: var(--color-text-muted);
  font-size: 10px;
}

.save-status {
  margin: 0;
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
}
</style>
