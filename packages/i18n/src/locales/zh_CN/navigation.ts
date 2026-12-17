export const navigation = {
  chat: '聊天',
  data_collection: '数据采集',
  settings: '设置',
} as const;

export type NavigationMessages = typeof navigation;
