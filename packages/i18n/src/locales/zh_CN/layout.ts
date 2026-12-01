export const layout = {
  loading: '正在加载页面…',
  navigation: '页面导航',
  toggle_navigation: '切换页面导航',
  open_pages: '已打开的页面',
  content: '页面内容',
} as const;

export type LayoutMessages = typeof layout;
