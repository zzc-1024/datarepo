export interface RepoTagGroupItem<T extends string | number = string> {
  /** 稳定值。 */
  value: T;
  /** 展示文案。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 视觉语义。 */
  tone?: 'default' | 'accent' | 'success' | 'warning' | 'danger';
}
