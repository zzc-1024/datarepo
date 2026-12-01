<script setup lang="ts">
import { RepoToggle } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoToggleEditorExample' });

const bold = ref(true);
const italic = ref(false);
const underline = ref(false);
const text = ref('清晰的界面，让协作更自然。');
</script>

<template>
  <div class="editor-card">
    <div class="editor-toolbar">
      <RepoToggle v-model="bold" aria-label="粗体">
        <strong>B</strong>
      </RepoToggle>
      <RepoToggle v-model="italic" aria-label="斜体">
        <em>I</em>
      </RepoToggle>
      <RepoToggle v-model="underline" aria-label="下划线" variant="soft">
        <span class="underline-icon">U</span>
      </RepoToggle>
      <span>富文本编辑</span>
    </div>
    <div
      class="editor-content"
      :style="{
        fontWeight: bold ? 600 : 400,
        fontStyle: italic ? 'italic' : 'normal',
        textDecoration: underline ? 'underline' : 'none',
      }"
    >
      {{ text }}
    </div>
  </div>
</template>

<style scoped>
.editor-card {
  width: min(100%, 620px);
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.editor-toolbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.editor-toolbar > span {
  margin-left: auto;
  padding-right: 4px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}

.editor-toolbar strong,
.editor-toolbar em,
.underline-icon {
  font-family: Georgia, serif;
  font-size: 14px;
}

.underline-icon {
  text-decoration: underline;
}

.editor-content {
  min-height: 180px;
  padding: 32px;
  color: var(--color-text-primary);
  font-size: 18px;
  line-height: 1.8;
  transition:
    font-weight 120ms ease,
    color 120ms ease;
}
</style>
