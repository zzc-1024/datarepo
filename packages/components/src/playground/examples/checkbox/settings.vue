<script setup lang="ts">
import { RepoCheckbox } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoCheckboxSettingsExample' });

const notifications = ref(true);
const digest = ref(false);
const analytics = ref<'yes' | 'no'>('yes');
</script>

<template>
  <div class="settings-card">
    <header>
      <span>COMMUNICATION</span>
      <h4>通知偏好</h4>
      <p>选择你希望接收的产品与账户消息。</p>
    </header>
    <div class="settings-list">
      <RepoCheckbox
        v-model="notifications"
        label="重要账户通知"
        description="登录风险、账单和服务异常会始终通过邮件通知。"
      />
      <RepoCheckbox
        v-model="digest"
        label="每周工作摘要"
        description="汇总本周完成的部署、协作和代码审查。"
      />
      <RepoCheckbox
        v-model="analytics"
        label="产品体验洞察"
        description="接收基于使用习惯生成的功能建议。"
        true-value="yes"
        false-value="no"
      />
    </div>
    <div class="settings-status">
      <code>notifications: {{ notifications }}</code>
      <code>digest: {{ digest }}</code>
      <code>analytics: "{{ analytics }}"</code>
    </div>
  </div>
</template>

<style scoped>
.settings-card {
  max-width: 600px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.settings-card header {
  padding: 20px 22px;
  border-bottom: 1px solid var(--color-border);
}

.settings-card header span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.settings-card h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.settings-card header p {
  margin: 7px 0 0;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.settings-list {
  display: grid;
  gap: 18px;
  padding: 22px;
}

.settings-status {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px 22px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.settings-status code {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
