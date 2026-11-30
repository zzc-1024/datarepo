import type { TranslationShape } from '../../types';
import type { CommonMessages } from '../zh_CN/common';

export const common = {
  name: 'UniRepo',
  greeting: 'Hello, {{name}}!',
  items_count: '{{count}} items in total',
  nested: {
    welcome: 'Welcome back',
    logout: 'Log out',
  },
} satisfies TranslationShape<CommonMessages>;
