<script setup lang="ts">
import { RepoSlider } from '@repo/components';
import { computed, ref } from 'vue';

defineOptions({ name: 'RepoSliderVolumeExample' });

const volume = ref([68]);
const muted = computed(() => volume.value[0] === 0);
</script>

<template>
  <div class="audio-card">
    <div class="track-art" aria-hidden="true">
      <span>R</span>
    </div>
    <div class="track-copy">
      <span>NOW PLAYING</span>
      <h4>静夜里的城市脉冲</h4>
      <p>Repo Sessions · 03:42</p>
    </div>
    <div class="volume-control">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 8h3l4-3v10l-4-3H3V8Z" />
        <path v-if="!muted" d="M13 7c1.5 1.8 1.5 4.2 0 6M15.5 4.5c3 3 3 8 0 11" />
        <path v-else d="m13 7 4 6M17 7l-4 6" />
      </svg>
      <RepoSlider v-model="volume" aria-label="音量" />
      <output>{{ volume[0] }}%</output>
    </div>
  </div>
</template>

<style scoped>
.audio-card {
  display: grid;
  width: min(100%, 640px);
  grid-template-columns: auto minmax(0, 1fr);
  gap: 18px;
  align-items: center;
  margin: 0 auto;
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: linear-gradient(135deg, var(--color-surface), var(--color-primary-soft));
  box-shadow: var(--shadow-card);
}

.track-art {
  display: grid;
  width: 76px;
  height: 76px;
  place-items: center;
  border-radius: 8px;
  background: linear-gradient(145deg, var(--color-primary-hover), var(--color-primary));
  color: var(--color-on-primary);
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 600;
}

.track-copy > span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.track-copy h4 {
  margin: 7px 0 0;
  color: var(--color-text-primary);
  font-size: 17px;
}

.track-copy p {
  margin: 5px 0 0;
  color: var(--color-text-secondary);
  font-size: 11px;
}

.volume-control {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 20px minmax(0, 1fr) 38px;
  gap: 12px;
  align-items: center;
  padding-top: 18px;
  border-top: 1px solid var(--color-border);
}

.volume-control svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--color-text-secondary);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.volume-control output {
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
  text-align: right;
}
</style>
