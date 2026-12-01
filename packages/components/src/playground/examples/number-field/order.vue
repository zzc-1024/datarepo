<script setup lang="ts">
import { RepoNumberField } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoNumberFieldOrderExample' });

const quantity = ref(3);
const unitPrice = ref(128.5);
const subtotal = computed(() => (quantity.value ?? 0) * (unitPrice.value ?? 0));
</script>

<template>
  <div class="order-card">
    <div class="order-heading">
      <span>ORDER PREVIEW</span>
      <h4>团队席位</h4>
      <p>购买数量与单价均支持键盘步进、滚轮调整和直接输入。</p>
    </div>
    <div class="order-fields">
      <RepoNumberField v-model="quantity" label="席位数量" :min="1" :max="50" :step="1" />
      <RepoNumberField
        v-model="unitPrice"
        label="单价（人民币）"
        :min="0"
        :step="0.5"
        :format-options="{
          style: 'currency',
          currency: 'CNY',
          minimumFractionDigits: 2,
        }"
        locale="zh-CN"
      />
    </div>
    <div class="order-total">
      <span>小计</span>
      <strong>{{
        new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(subtotal)
      }}</strong>
    </div>
  </div>
</template>

<style scoped>
.order-card {
  width: min(100%, 600px);
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.order-heading {
  padding: 20px 22px;
  border-bottom: 1px solid var(--color-border);
}

.order-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.order-heading h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.order-heading p {
  margin: 7px 0 0;
  color: var(--color-text-secondary);
  font-size: 12px;
}

.order-fields {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 18px;
  padding: 22px;
}

.order-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.order-total span {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.order-total strong {
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: 16px;
}

@media (max-width: 560px) {
  .order-fields {
    grid-template-columns: 1fr;
  }
}
</style>
