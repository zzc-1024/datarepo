import type { TranslationShape } from '../../types';
import type { ZhCnResource } from '../zh_CN';
import { chat } from './chat';
import { common } from './common';
import { data_collection } from './dataCollection';
import { layout } from './layout';
import { navigation } from './navigation';
import { settings } from './settings';
import { windowControls } from './windowControls';

export const en_US = {
  translation: {
    ...common,
    chat,
    data_collection,
    layout,
    navigation,
    settings,
    window_controls: windowControls,
  },
} satisfies TranslationShape<ZhCnResource>;
