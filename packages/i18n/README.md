# @repo/i18n

翻译资源按语言和业务领域拆分，减少多人同时修改同一个文件时的冲突。

## 目录约定

```text
src/locales/
├── zh_CN/
│   ├── chat.ts
│   ├── common.ts
│   └── index.ts
└── en_US/
    ├── chat.ts
    ├── common.ts
    └── index.ts
```

- `zh_CN` 是类型基准。
- 同一语言的每个领域使用独立模块。
- `index.ts` 只负责组装领域模块，不存放具体文案。
- 对外仍通过 `@repo/i18n` 的 `t`、`changeLanguage` 和默认实例使用，调用方无需调整。

## 新增或修改文案

1. 在 `zh_CN/<domain>.ts` 增加基准文案。
2. 在其他语言相同路径的领域文件中补齐翻译。
3. 如果是新领域，在每个语言的 `index.ts` 中注册该模块。
4. 运行 `pnpm --filter @repo/i18n check-types`。

其他语言通过 `TranslationShape` 约束键结构。缺少键、写错层级或直接新增未经基准定义的键会在类型检查阶段失败。

## 新增语言

1. 复制 `zh_CN` 目录并只修改文案值。
2. 将复制后的类型导入改为继续引用 `zh_CN`。
3. 在 `src/index.ts` 的 `resources` 与 `supportedLanguages` 中注册语言代码。
4. 运行 `pnpm check-types`。
