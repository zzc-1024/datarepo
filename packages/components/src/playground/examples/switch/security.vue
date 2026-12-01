<script setup lang="ts">
import { RepoSwitch } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoSwitchSecurityExample' });

const alerts = ref(true);
const approvals = ref(false);
const maintenance = ref<'enabled' | 'disabled'>('enabled');
</script>

<template>
  <div class="security-card">
    <div class="security-heading">
      <span class="security-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 3 5 6v5c0 4.5 2.8 8.2 7 10 4.2-1.8 7-5.5 7-10V6l-7-3Z" />
        </svg>
      </span>
      <div>
        <h4>安全策略</h4>
        <p>调整当前工作区的登录与审批保护。</p>
      </div>
    </div>
    <div class="security-list">
      <RepoSwitch
        v-model="alerts"
        label="异常登录提醒"
        description="检测新设备或异常地区登录时通知管理员。"
      />
      <RepoSwitch
        v-model="approvals"
        label="强制双人审批"
        description="生产部署必须由另一名管理员确认。"
      />
      <RepoSwitch
        v-model="maintenance"
        label="维护窗口"
        description="允许系统在预设时段执行自动维护。"
        true-value="enabled"
        false-value="disabled"
      />
    </div>
  </div>
</template>

<style scoped>
.security-card {
  width: min(100%, 640px);
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.security-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.security-icon {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 7px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.security-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.security-heading h4 {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 15px;
}

.security-heading p {
  margin: 4px 0 0;
  color: var(--color-text-secondary);
  font-size: 11px;
}

.security-list {
  display: grid;
  gap: 0;
  padding: 0 20px;
}

.security-list :deep(.repo-switch) {
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border);
}

.security-list :deep(.repo-switch:last-child) {
  border-bottom: 0;
}
</style>
