import type { TranslationShape } from '../../types';
import type { ChatMessages } from '../zh_CN/chat';

export const chat = {
  user: 'User',
  assistant: 'Assistant',
  error: {
    request_failed: 'Request failed',
    unknown: 'Unknown error',
  },
  conversation: {
    history: 'History',
    new: 'New chat',
    untitled: 'New chat',
    toggle: 'Open chat history',
  },
} satisfies TranslationShape<ChatMessages>;
