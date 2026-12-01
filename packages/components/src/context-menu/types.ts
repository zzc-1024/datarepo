export interface RepoContextMenuItem {
  /** 菜单项类型。 */
  type: 'item';
  /** 稳定且唯一的菜单项标识。 */
  id: string;
  /** 菜单项文案。 */
  label: string;
  /** 右侧快捷键提示。 */
  shortcut?: string;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 是否使用危险操作样式。 */
  danger?: boolean;
  /** 选中后是否保持菜单打开。 */
  keepOpen?: boolean;
}

export interface RepoContextMenuCheckboxItem extends Omit<RepoContextMenuItem, 'type' | 'danger'> {
  /** 菜单项类型。 */
  type: 'checkbox';
  /** 当前勾选状态。 */
  checked: boolean | 'indeterminate';
}

export interface RepoContextMenuRadioItem {
  /** 单选项的唯一值。 */
  value: string;
  /** 单选项文案。 */
  label: string;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 选中后是否保持菜单打开。 */
  keepOpen?: boolean;
}

export interface RepoContextMenuRadioGroup {
  /** 菜单项类型。 */
  type: 'radio';
  /** 单选组标识。 */
  id: string;
  /** 单选组当前值。 */
  value: string;
  /** 单选项。 */
  items: RepoContextMenuRadioItem[];
}

export interface RepoContextMenuLabel {
  /** 菜单项类型。 */
  type: 'label';
  /** 菜单组标识。 */
  id: string;
  /** 标签文案。 */
  label: string;
}

export interface RepoContextMenuSeparator {
  /** 菜单项类型。 */
  type: 'separator';
  /** 分隔线标识。 */
  id: string;
}

export interface RepoContextMenuSubmenu extends Omit<RepoContextMenuItem, 'type'> {
  /** 菜单项类型。 */
  type: 'submenu';
  /** 子菜单项。 */
  children: RepoContextMenuEntry[];
}

export type RepoContextMenuEntry =
  | RepoContextMenuItem
  | RepoContextMenuCheckboxItem
  | RepoContextMenuRadioGroup
  | RepoContextMenuLabel
  | RepoContextMenuSeparator
  | RepoContextMenuSubmenu;

export type RepoContextMenuSelectableEntry =
  | RepoContextMenuItem
  | RepoContextMenuSubmenu
  | RepoContextMenuCheckboxItem
  | RepoContextMenuRadioItem;
