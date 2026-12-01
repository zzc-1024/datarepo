import type { TranslationShape } from '../../types';
import type { LayoutMessages } from '../zh_CN/layout';

export const layout = {
  loading: 'Loading pages…',
  navigation: 'Page navigation',
  toggle_navigation: 'Toggle page navigation',
  open_pages: 'Open pages',
  content: 'Page content',
} satisfies TranslationShape<LayoutMessages>;
