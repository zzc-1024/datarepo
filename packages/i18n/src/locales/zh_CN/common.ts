export const common = {
  name: 'UniRepo',
  greeting: '你好，{{name}}！',
  items_count: '共 {{count}} 项',
  nested: {
    welcome: '欢迎回来',
    logout: '退出登录',
  },
} as const;

export type CommonMessages = typeof common;
