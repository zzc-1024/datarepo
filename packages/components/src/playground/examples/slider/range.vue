<script setup lang="ts">
import { RepoSlider } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoSliderRangeExample' });

const price = ref([240, 760]);
const temperature = ref([22]);
</script>

<template>
  <div class="filter-card">
    <div class="filter-heading">
      <span>PRICE FILTER</span>
      <h4>预算范围</h4>
    </div>
    <div class="price-value">
      <strong>¥{{ price[0] }}</strong>
      <span>—</span>
      <strong>¥{{ price[1] }}</strong>
    </div>
    <RepoSlider
      v-model="price"
      :min="0"
      :max="1000"
      :step="20"
      :min-steps-between-thumbs="2"
      aria-label="预算"
    />

    <div class="temperature-row">
      <div>
        <strong>舒适温度</strong>
        <span>{{ temperature[0] }}°C</span>
      </div>
      <RepoSlider
        v-model="temperature"
        class="temperature-slider"
        orientation="vertical"
        :min="16"
        :max="30"
        aria-label="舒适温度"
      />
    </div>
  </div>
</template>

<style scoped>
.filter-card {
  width: min(100%, 560px);
  margin: 0 auto;
  padding: 26px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.filter-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.filter-heading h4 {
  margin: 6px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.price-value {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 24px 0 18px;
  color: var(--color-text-primary);
}

.price-value strong {
  font-family: var(--font-mono);
  font-size: 15px;
}

.price-value span {
  color: var(--color-text-muted);
}

.temperature-row {
  display: flex;
  height: 150px;
  align-items: center;
  justify-content: space-between;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}

.temperature-row strong,
.temperature-row span {
  display: block;
}

.temperature-row strong {
  color: var(--color-text-primary);
  font-size: 13px;
}

.temperature-row span {
  margin-top: 5px;
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
}

.temperature-slider {
  height: 120px;
  margin-right: 14px;
}
</style>
