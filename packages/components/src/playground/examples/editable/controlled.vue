<script setup lang="ts">
import { RepoEditable } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoEditableControlledExample' });

const projectTitle = ref('Atlas · AI 工作台');
const state = ref<'edit' | 'submit' | 'cancel'>('submit');
const remaining = computed(() => 36 - projectTitle.value.length);
</script>

<template>
  <div class="settings-stage">
    <div class="settings-card">
      <div class="settings-heading">
        <span>PROJECT SETTINGS</span>
        <h4>基础信息</h4>
      </div>

      <RepoEditable
        v-model="projectTitle"
        label="项目标题"
        aria-label="编辑项目标题"
        activation-mode="none"
        submit-mode="none"
        :max-length="36"
        @update:state="state = $event"
      >
        <template #preview="{ modelValue, isEmpty }">
          <span class="title-preview" :class="{ 'title-preview--empty': isEmpty }">
            {{ modelValue || '未设置标题' }}
          </span>
        </template>
        <template #hint>
          <span class="field-meta">
            <i :class="`state-${state}`">{{ state }}</i>
            <span>剩余 {{ remaining }} 字</span>
          </span>
        </template>
      </RepoEditable>

      <p class="settings-note">此示例仅在点击保存按钮时提交，Esc 或取消按钮保留旧值。</p>
    </div>
  </div>
</template>

<style scoped>
.settings-stage {
  display: grid;
  min-height: 280px;
  place-items: center;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface-muted);
}

.settings-card {
  width: min(100%, 520px);
  padding: 22px 24px;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: var(--color-surface);
}

.settings-heading {
  margin-bottom: 22px;
}

.settings-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.settings-heading h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.title-preview {
  color: var(--color-text-primary);
  font-weight: 500;
}

.title-preview--empty {
  color: var(--color-text-muted);
  font-weight: 400;
}

.field-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 9px;
}

.field-meta i {
  padding: 2px 5px;
  border-radius: 3px;
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-style: normal;
  text-transform: uppercase;
}

.field-meta .state-edit {
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.field-meta .state-cancel {
  background: var(--color-warning-soft);
  color: var(--color-warning-hover);
}

.settings-note {
  margin: 16px 0 0;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 11px;
  line-height: 1.6;
}
</style>
