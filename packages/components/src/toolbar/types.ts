export interface RepoToolbarButtonItem {
  /** 控件类型。 */
  type: 'button';
  /** 唯一标识。 */
  id: string;
  /** 按钮文案。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 是否使用强调样式。 */
  accent?: boolean;
}

export interface RepoToolbarLinkItem {
  /** 控件类型。 */
  type: 'link';
  /** 唯一标识。 */
  id: string;
  /** 链接文案。 */
  label: string;
  /** 链接地址。 */
  href: string;
  /** 原生 target。 */
  target?: string;
  /** 原生 rel。 */
  rel?: string;
}

export interface RepoToolbarSeparatorItem {
  /** 控件类型。 */
  type: 'separator';
  /** 唯一标识。 */
  id: string;
}

export interface RepoToolbarToggleItem {
  /** 唯一值。 */
  value: string;
  /** 选项文案。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
}

export interface RepoToolbarToggleGroupItem {
  /** 控件类型。 */
  type: 'toggle-group';
  /** 唯一标识。 */
  id: string;
  /** 当前值。 */
  value: string | string[] | undefined;
  /** 选择模式。 */
  mode?: 'single' | 'multiple';
  /** 切换项。 */
  items: RepoToolbarToggleItem[];
  /** 是否禁用整组。 */
  disabled?: boolean;
}

export type RepoToolbarItem =
  | RepoToolbarButtonItem
  | RepoToolbarLinkItem
  | RepoToolbarSeparatorItem
  | RepoToolbarToggleGroupItem;

export type RepoToolbarActionItem = RepoToolbarButtonItem | RepoToolbarLinkItem;
