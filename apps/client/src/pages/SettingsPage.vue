<template>
  <section class="settings-page">
    <header class="settings-page__header">
      <h1>{{ t('settings.title') }}</h1>
    </header>

    <div class="settings-row">
      <div class="settings-row__copy">
        <label for="language-select">{{ t('settings.language') }}</label>
        <p id="language-description">{{ t('settings.language_description') }}</p>
      </div>

      <select
        id="language-select"
        :value="language"
        aria-describedby="language-description"
        @change="handleLanguageChange"
      >
        <option
          v-for="supportedLanguage in supportedLanguages"
          :key="supportedLanguage"
          :value="supportedLanguage"
        >
          {{ LANGUAGE_LABELS[supportedLanguage] }}
        </option>
      </select>
    </div>

    <div class="settings-row">
      <div class="settings-row__copy">
        <label for="layout-select">{{ t('settings.layout') }}</label>
        <p id="layout-description">{{ t('settings.layout_description') }}</p>
      </div>

      <select
        id="layout-select"
        :value="layoutId"
        aria-describedby="layout-description"
        @change="handleLayoutChange"
      >
        <option v-for="layout in layouts" :key="layout.id" :value="layout.id">
          {{ t(layout.labelKey) }}
        </option>
      </select>
    </div>

    <div class="settings-row">
      <div class="settings-row__copy">
        <label for="theme-select">{{ t('settings.theme') }}</label>
        <p id="theme-description">{{ t('settings.theme_description') }}</p>
      </div>

      <select
        id="theme-select"
        :value="theme"
        aria-describedby="theme-description"
        @change="handleThemeChange"
      >
        <option value="system">{{ t('settings.theme_system') }}</option>
        <option
          v-for="availableTheme in THEMES"
          :key="availableTheme.id"
          :value="availableTheme.id"
        >
          {{ availableTheme.label[language] }}
        </option>
      </select>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  supportedLanguages,
  useI18n,
  useTheme,
  type SupportedLanguage,
  type Theme,
} from '@repo/composables';
import { THEMES } from '@repo/styles/themes';

import { isLayoutId, useLayoutManager } from '@/layouts/layoutManager';

const LANGUAGE_LABELS = {
  zh_CN: '简体中文',
  en_US: 'English',
} as const satisfies Record<SupportedLanguage, string>;

const { t, language, changeLanguage } = useI18n();
const { theme, changeTheme } = useTheme();
const { layoutId, layouts, changeLayout } = useLayoutManager();

function handleLanguageChange(event: Event) {
  const nextLanguage = (event.target as HTMLSelectElement).value as SupportedLanguage;
  void changeLanguage(nextLanguage);
}

function handleThemeChange(event: Event) {
  const nextTheme = (event.target as HTMLSelectElement).value as Theme;
  changeTheme(nextTheme);
}

function handleLayoutChange(event: Event) {
  const nextLayout = (event.target as HTMLSelectElement).value;
  if (!isLayoutId(nextLayout)) {
    console.error(`[SettingsPage] 不支持的布局：${nextLayout}`);
    return;
  }
  changeLayout(nextLayout);
}
</script>

<style scoped>
.settings-page {
  height: 100%;
  padding: var(--space-6);
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.settings-page__header {
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

h1 {
  margin: 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

.settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  padding: var(--space-5) 0;
}

.settings-row__copy label {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
}

.settings-row__copy p {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

select {
  min-width: 168px;
  padding: var(--space-2) 30px var(--space-2) 10px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
}

select:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

@media (max-width: 480px) {
  .settings-page {
    padding: var(--space-4);
  }

  .settings-row {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--space-3);
  }

  select {
    width: 100%;
  }
}
</style>
