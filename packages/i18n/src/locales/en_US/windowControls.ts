import type { TranslationShape } from '../../types';
import type { WindowControlMessages } from '../zh_CN/windowControls';

export const windowControls = {
  minimize: 'Minimize',
  maximize: 'Maximize',
  restore: 'Restore',
  close: 'Close',
} satisfies TranslationShape<WindowControlMessages>;
