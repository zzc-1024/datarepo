import type { TranslationShape } from '../../types';
import type { NavigationMessages } from '../zh_CN/navigation';

export const navigation = {
  chat: 'Chat',
  data_collection: 'Data Collection',
  settings: 'Settings',
} satisfies TranslationShape<NavigationMessages>;
