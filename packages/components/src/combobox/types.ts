export interface RepoComboboxOption<T extends string | number = string> {
  /** 稳定值。 */
  value: T;
  /** 展示文本。 */
  label: string;
  /** 辅助说明。 */
  description?: string;
  /** 分组名称。 */
  group?: string;
  /** 是否禁用。 */
  disabled?: boolean;
}
