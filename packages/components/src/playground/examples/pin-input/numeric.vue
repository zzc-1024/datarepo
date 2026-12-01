<script setup lang="ts">
import { RepoPinInput, type RepoPinInputValue } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoPinInputNumericExample' });

const pin = ref<Array<number | undefined>>([]);
const status = ref('请输入 4 位数字密码');

function updatePin(value: RepoPinInputValue): void {
  pin.value = value.filter((item): item is number => typeof item === 'number');
}

function completePin(value: RepoPinInputValue): void {
  status.value = `已验证 ${value.join('•')}`;
}
</script>

<template>
  <div class="lock-card">
    <div class="lock-copy">
      <span>SECURE ACTION</span>
      <h4>确认生产部署</h4>
      <p>请输入一次性部署密码以继续。</p>
    </div>
    <RepoPinInput
      v-model="pin"
      label="部署密码"
      :length="4"
      mask
      type="number"
      required
      @update:model-value="updatePin"
      @complete="completePin"
    />
    <output>{{ status }}</output>
  </div>
</template>

<style scoped>
.lock-card {
  width: min(100%, 500px);
  margin: 0 auto;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background:
    linear-gradient(135deg, var(--color-surface-muted), var(--color-surface)), var(--color-surface);
}

.lock-copy > span {
  color: var(--color-warning-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.lock-copy h4 {
  margin: 7px 0 0;
  color: var(--color-text-primary);
  font-size: 17px;
}

.lock-copy p {
  margin: 6px 0 22px;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.lock-card output {
  display: block;
  margin-top: 16px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
