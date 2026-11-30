export const settings = {
  title: '设置',
  language: '显示语言',
  language_description: '选择应用界面使用的语言。',
  theme: '主题外观',
  theme_description: '选择主题，或跟随系统外观设置。',
  theme_system: '跟随系统',
} as const;

export type SettingsMessages = typeof settings;
