export const settings = {
  title: '设置',
  language: '显示语言',
  language_description: '选择应用界面使用的语言。',
  theme: '主题外观',
  theme_description: '选择主题，或跟随系统外观设置。',
  theme_system: '跟随系统',
  layout: '界面布局',
  layout_description: '选择模拟桌面或传统网页布局。',
  layout_desktop: '模拟桌面',
  layout_web: '网页布局',
} as const;

export type SettingsMessages = typeof settings;
