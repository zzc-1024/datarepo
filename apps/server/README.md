# CloudBase oRPC HTTP 云函数

CloudBase HTTP 云函数运行现有的 `src/index.ts` oRPC 路由。
Vite 会将服务端、工作区 API 契约及大多数 npm 依赖打包到 `cloudbase/index.js`。
PGlite 需要独立的 WASM 等资源，因此保留为外部依赖，由 CloudBase 根据
`cloudbase/package.json` 安装。

## 数据库

Drizzle 表结构和共享 Zod 模型位于 `packages/database`，服务端保留数据库连接、
查询和迁移。API 使用从表结构生成的模型；JSONB 消息使用共享 Zod 定义进行验证。
外部包统一通过 `@repo/database` 导入共享表和模型；新增公开定义时在该包的
`src/index.ts` 中导出。
首次启动前，从根目录 `.env.example` 创建 `.env` 并选择一种数据库：

- `DATABASE_PROVIDER=pglite`（默认）：`PGLITE_DATA_DIR=./data/pglite` 将数据保存到
  服务端工作目录下。相对路径以启动命令的工作目录为准；迁移与服务启动必须使用相同路径。
  磁盘数据库的父目录在迁移或启动时自动创建。
  测试可使用 `PGLITE_DATA_DIR=memory://`。PGlite 数据目录仅供单进程使用，
  不适合多副本或无持久磁盘的云函数。
- `DATABASE_PROVIDER=pg`：设置 `DATABASE_URL` 为 PostgreSQL 连接字符串，例如
  `postgresql://user:password@localhost:5432/unirepo`。按照数据库服务要求在连接
  字符串中配置 TLS。多实例部署应使用 PostgreSQL。

在仓库根目录执行迁移，再启动服务：

```powershell
pnpm --filter @repo/server db:migrate
pnpm --filter @repo/server dev
```

迁移会读取根目录与本地开发相同的 `.env` 文件，进程环境变量优先。
升级到 Drizzle 1.x 后首次迁移现有数据库前，请先备份数据库；迁移器会升级旧的
迁移历史，并保留已执行迁移的状态。
修改 schema 后运行 `pnpm --filter @repo/server db:generate` 生成并提交迁移，
然后对目标数据库运行 `db:migrate`。部署前应从能够连接目标 PostgreSQL 的环境
执行迁移，服务启动不会自动变更表结构；缺表或连接失败会直接报错。

首次启动时，如果不存在 ID 为 `1` 的模型提供方，会用 `OPENAI_BASE_URL`、
`OPENAI_API_KEY` 和 `OPENAI_MODEL` 创建默认配置；之后修改环境变量不会覆盖数据库
中的配置。原有模拟会话和虚构模型提供方不会写入数据库，内存中的旧数据也无法自动迁移。
模型 API Key 及聊天内容以明文存储在数据库中，应限制数据库、备份及文件访问。
现有接口仍会返回模型 API Key，在实现身份验证和移除公开响应中的密钥前，请勿公开服务。

oRPC 契约中模型提供方的 `description` 在未设置时为 `null`；创建时可省略或传入
`null`。聊天消息的 `timestamp` 使用 ISO 8601 字符串（例如 `new Date().toISOString()`），
与数据库 JSON 存储一致；会话的 `createdAt`、`updatedAt` 仍为 `Date`。旧客户端需要
同步更新，已有数据库中的消息时间无需迁移。
`check-types` 会检查 Drizzle 查询结果与 oRPC 契约的类型一致性；JSONB 的 `$type`
仅提供静态类型，数据库内数据的实际格式由 oRPC 输出校验检查。

CloudBase 云函数可能重启或横向扩容，文件系统不保证持久或共享，不应使用 PGlite
保存正式数据。部署时使用 `DATABASE_PROVIDER=pg` 和可从云函数访问的
`DATABASE_URL`；在部署前对该数据库执行迁移。云端数据库及网络权限需自行配置。

## 构建和部署

服务端提供两个独立的构建任务：

- `pnpm --filter @repo/server build:local`：本地构建，产物位于 `apps/server/dist/`。
- `pnpm --filter @repo/server build:cloudbase`：CloudBase 构建，产物位于 `apps/server/cloudbase/`。
- `pnpm --filter @repo/server build`：按顺序执行以上两个构建。

在仓库根目录执行以下命令，单独构建并部署配置好的 `orpc-api` 云函数：

```powershell
pnpm --filter @repo/server build:cloudbase
tcb fn deploy orpc-api
```

也可以运行 `pnpm cloudbase:deploy` 一次完成构建和部署。需要时，先运行
`tcb login` 完成登录并选择环境。HTTP 云函数监听 9000 端口，oRPC 接口路径为 `/rpc`。

所有环境配置统一放在仓库根目录的 `.env`。CloudBase CLI 会自动读取此文件。
请设置 `TCB_ENV_ID`、`HOST`、`PORT`、`CLOUDBASE_PORT`、`OPENAI_BASE_URL`、
`OPENAI_API_KEY`、`OPENAI_MODEL` 和上述数据库变量。本地服务使用 `PORT`（默认 3000）；
云函数使用 `CLOUDBASE_PORT`（必须为 9000）。`HOST` 应为 `0.0.0.0`。
部署配置通过变量引用这些值，不会将其写入受 Git 跟踪的 JSON 文件。
根目录 `.env` 已被 Git 忽略；可参考根目录的 `.env.example` 创建自己的配置。

本地开发时，`pnpm --filter @repo/server dev` 使用 Vite 的 `loadEnv` 自动读取根目录
中适用于 `development` 模式的 `.env` 文件：基础 `.env`、`.env.local`、
`.env.development` 和 `.env.development.local`。后加载的文件覆盖同名配置，启动进程
已有的环境变量优先级最高。`HOST` 和 `PORT` 也可由启动进程的环境变量覆盖。

云函数默认不公开。在完成身份验证功能前，请保持此设置：当前模型提供方响应包含
API Key 字段，未授权访问也可能导致模型接口被滥用。添加身份验证并从公开响应中
移除密钥后，再相应配置 CloudBase 访问权限和客户端传输方式。

客户端的后端地址来自 `VITE_API_ORIGIN`：开发模式（`pnpm dev`）由根目录
`.env.development` 固定指向本地后端 `http://127.0.0.1:3000`；构建产物
（`vite build`、`--mode cloudbase`）则从根目录 `.env` 读取（部署前端时请将其设为
已部署的 HTTP 云函数域名）。部署后请验证 `chat.chatStream` 是否能通过网关正常流式传输；
如果网关不支持，可改用 CloudBase 云托管运行常驻 oRPC 服务。
