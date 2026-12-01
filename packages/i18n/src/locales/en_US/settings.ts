import type { TranslationShape } from '../../types';
import type { SettingsMessages } from '../zh_CN/settings';

export const settings = {
  title: 'Settings',
  language: 'Display language',
  language_description: 'Choose the language used throughout the app.',
  theme: 'Appearance',
  theme_description: 'Choose a theme or follow your system appearance.',
  theme_system: 'System',
  layout: 'Interface layout',
  layout_description: 'Choose the desktop-style or traditional web layout.',
  layout_desktop: 'Desktop',
  layout_web: 'Web',
} satisfies TranslationShape<SettingsMessages>;
