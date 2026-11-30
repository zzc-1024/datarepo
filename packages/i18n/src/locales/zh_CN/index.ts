import { chat } from './chat';
import { common } from './common';
import { navigation } from './navigation';
import { settings } from './settings';
import { windowControls } from './windowControls';

export const zh_CN = {
  translation: {
    ...common,
    chat,
    navigation,
    settings,
    window_controls: windowControls,
  },
} as const;

export type ZhCnResource = typeof zh_CN;
