<script setup lang="ts">
import { RepoCheckbox, RepoTabs, type RepoTabItem } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoTabsSettingsExample' });

const active = ref('profile');
const tabs: RepoTabItem[] = [
  { value: 'profile', label: '个人资料' },
  { value: 'notifications', label: '通知' },
  { value: 'security', label: '安全' },
  { value: 'billing', label: '账单', disabled: true },
];
const publicProfile = ref(true);
</script>

<template>
  <div class="tabs-card">
    <RepoTabs v-model="active" :items="tabs" aria-label="账户设置">
      <template #content="{ item }">
        <div v-if="item.value === 'profile'" class="tab-panel">
          <div class="profile-avatar">A</div>
          <div>
            <h4>Alex Morgan</h4>
            <p>前端工程师 · Shanghai</p>
            <RepoCheckbox v-model="publicProfile" label="公开个人主页" />
          </div>
        </div>
        <div v-else-if="item.value === 'notifications'" class="setting-panel">
          <h4>通知摘要</h4>
          <p>项目动态将在工作日早晨 9:00 汇总发送。</p>
        </div>
        <div v-else class="setting-panel">
          <h4>安全中心</h4>
          <p>最近一次登录为今天 08:42，未发现异常会话。</p>
        </div>
      </template>
    </RepoTabs>
    <footer>
      当前面板：<code>{{ active }}</code>
    </footer>
  </div>
</template>

<style scoped>
.tabs-card {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.tab-panel {
  display: flex;
  min-height: 150px;
  align-items: flex-start;
  gap: 16px;
}

.profile-avatar {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-primary-hover);
  color: var(--color-on-primary);
  font-family: var(--font-mono);
  font-weight: 600;
}

.tab-panel h4,
.setting-panel h4 {
  margin: 2px 0 0;
  color: var(--color-text-primary);
  font-size: 15px;
}

.tab-panel p,
.setting-panel p {
  margin: 5px 0 18px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.setting-panel {
  min-height: 150px;
}

.tabs-card footer {
  padding: 10px 18px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: 10px;
}

.tabs-card footer code {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
}
</style>
