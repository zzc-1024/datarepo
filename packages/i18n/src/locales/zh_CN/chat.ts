export const chat = {
  user: '用户',
  assistant: '智能助手',
  error: {
    request_failed: '请求失败',
    unknown: '未知错误',
  },
  conversation: {
    history: '历史对话',
    new: '新建对话',
    untitled: '新对话',
    toggle: '打开历史对话',
  },
} as const;

export type ChatMessages = typeof chat;
