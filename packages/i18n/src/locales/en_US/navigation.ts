import type { TranslationShape } from '../../types';
import type { NavigationMessages } from '../zh_CN/navigation';

export const navigation = {
  chat: 'Chat',
  settings: 'Settings',
} satisfies TranslationShape<NavigationMessages>;
