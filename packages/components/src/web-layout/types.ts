export type WebLayoutValue = string | number;

export type WebLayoutIcon =
  | {
      type: 'svg';
      paths: readonly string[];
    }
  | {
      type: 'image';
      src: string;
    };

export interface WebLayoutNavigationItem {
  value: WebLayoutValue;
  label: string;
  group?: string;
  disabled?: boolean;
  icon?: WebLayoutIcon;
}

export interface WebLayoutPage {
  value: WebLayoutValue;
  label: string;
}
