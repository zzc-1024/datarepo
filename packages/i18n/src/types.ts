export type TranslationShape<T> = T extends string
  ? string
  : T extends object
    ? { [Key in keyof T]: TranslationShape<T[Key]> }
    : never;
