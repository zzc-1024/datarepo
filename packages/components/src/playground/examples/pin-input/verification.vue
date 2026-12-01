<script setup lang="ts">
import { RepoPinInput } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoPinInputVerificationExample' });

const code = ref<string[]>([]);
const complete = ref(false);

function handleComplete(): void {
  complete.value = true;
}
</script>

<template>
  <div class="verification-card">
    <span class="verification-icon" aria-hidden="true">6</span>
    <h4>输入验证码</h4>
    <p>验证码已发送至 m•••@example.com，有效期 5 分钟。</p>
    <RepoPinInput
      v-model="code"
      label="邮箱验证码"
      :length="6"
      :separators-after="[3]"
      otp
      type="text"
      @complete="handleComplete"
    />
    <span class="verification-status" :class="{ 'verification-status--complete': complete }">
      {{ complete ? `验证码 ${code.join('')} 已填满` : '支持直接粘贴完整验证码' }}
    </span>
  </div>
</template>

<style scoped>
.verification-card {
  display: grid;
  width: min(100%, 560px);
  place-items: center;
  gap: 12px;
  margin: 0 auto;
  padding: 34px 24px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  text-align: center;
}

.verification-icon {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 12px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 600;
}

.verification-card h4 {
  margin: 4px 0 0;
  color: var(--color-text-primary);
  font-size: 18px;
}

.verification-card > p {
  margin: 0 0 8px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.verification-status {
  margin-top: 6px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}

.verification-status--complete {
  color: var(--color-primary);
}
</style>
