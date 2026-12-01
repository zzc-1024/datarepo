import type { UseToastManagerReturn } from 'reka-ui';
import { useToastManager } from 'reka-ui';

/** 获取当前 RepoToastProvider 的通知管理器。 */
export function useRepoToast<
  Data extends object = Record<string, unknown>,
>(): UseToastManagerReturn<Data> {
  return useToastManager<Data>();
}
