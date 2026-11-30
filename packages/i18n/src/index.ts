import i18next from 'i18next';

import { en_US } from './en_US';
import type { TranslationShape } from './types';
import { zh_CN } from './zh_CN';

export const supportedLanguages = ['zh_CN', 'en_US'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

const resources = {
  zh_CN,
  en_US,
} as const satisfies Record<SupportedLanguage, TranslationShape<TranslationResource>>;

export type TranslationResource = typeof zh_CN;

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: TranslationResource;
    returnNull: false;
  }
}

i18next.init({
  lng: 'zh_CN',
  fallbackLng: 'zh_CN',
  resources,
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18next;

export const t = i18next.t.bind(i18next);

export async function changeLanguage(lng: SupportedLanguage) {
  await i18next.changeLanguage(lng);
}
