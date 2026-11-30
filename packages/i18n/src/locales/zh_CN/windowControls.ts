export const windowControls = {
  minimize: '最小化',
  maximize: '最大化',
  restore: '还原',
  close: '关闭',
} as const;

export type WindowControlMessages = typeof windowControls;
