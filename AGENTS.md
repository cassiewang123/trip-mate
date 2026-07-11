# AGENTS.md

本文件为 AI 编码助手（以及协作者）提供在本仓库中高效、安全工作的关键信息。请在动手改代码前完整阅读。

## 项目身份

- 中文名：**出逃计划**
- 英文名：**Trip Mate**
- 仓库：`git@github.com:cassiewang123/trip-mate.git`，默认分支 `master`
- 定位：面向自由行用户的 AI 旅行攻略生成网站。用户填写目的地、天数、同行关系与偏好后，后端即时生成每日路线、酒店推荐、预算拆解、小红书热门攻略参考和避坑提醒。

> 品牌标识统一规则：对外可见处（NavBar / Footer / index.html / README / api 注释）一律使用「出逃计划 · Trip Mate」双语标识，不要只写其中一个。`package.json` 的 `name` 字段保持 `chutaojihua`（npm 包名规范要求小写），属于内部标识，不参与品牌展示。

## 技术栈

- **前端**：React 18 + TypeScript + Vite 6 + Tailwind CSS 3 + Zustand + react-router-dom 7 + lucide-react
- **后端**：Express 4 + TypeScript（ESM，`"type": "module"`）
- **共享**：`shared/types.ts` 为前后端共用的类型契约，改动此处会同时影响两端
- **数据层**：内存数据模块（`api/data/*.ts`），无外部数据库；后续可平滑迁移 SQLite/PostgreSQL
- **部署**：单端口生产模式——Express 同时托管 `dist/` 静态资源和 `/api/*` 路由

## 目录结构

```
chutaojihua/
├── api/                      # 后端 Express
│   ├── data/                 # 目的地 / 同行人群 / 偏好 / 小红书 / 酒店 数据
│   ├── services/             # 业务服务层（budget/guide/hotels/xhs/destinations）
│   ├── routes/index.ts       # API 路由汇总
│   ├── app.ts                # Express 应用（含静态托管 dist/）
│   ├── server.ts             # 本地开发/生产入口（监听 PORT，默认 8000）
│   └── index.ts              # Vercel Serverless 入口（勿随意修改）
├── src/                      # 前端 React
│   ├── components/           # UI 组件（NavBar/Footer/Hero/GuideGenerator/GuideResult 等）
│   ├── data/                 # 前端偏好数据
│   ├── hooks/                # 自定义 hooks
│   ├── lib/                  # api / format 工具
│   ├── pages/Home.tsx        # 首页（组合顺序：Hero → DestinationInspiration → GuideGenerator → Footer）
│   └── store/appStore.ts     # zustand 全局状态
├── shared/types.ts           # 前后端共享类型
├── scripts/deploy.sh         # 一键远程部署脚本（rsync + PM2）
├── .env.example              # 环境变量示例（.env 已被 gitignore）
└── .trae/documents/          # PRD 与技术架构文档（参考性）
```

## 开发命令

```bash
npm install            # 安装依赖
npm run dev            # 同时启动前端 + 后端（concurrently）
npm run check          # TypeScript 类型检查（tsc --noEmit），改完代码先跑这个
npm run build          # 构建前端到 dist/（tsc -b && vite build）
npm run lint           # ESLint
```

**端口约定（全工程统一为 8000）**：
- 前端开发服务器：`http://localhost:5173/`
- 后端 API：`http://localhost:8000/api`（`api/server.ts` 默认 `PORT=8000`，`.env.example` 与 README 均一致）
- Vite 已配置 `/api` 代理到 `http://localhost:8000`，前端可直接 `fetch('/api/*')`
- 如需改端口，同步修改 `api/server.ts` 默认值、`.env.example`、`vite.config.ts` 的 proxy target、README 四处，保持一致

## API 一览

| 方法 | 路径 | 必填参数 | 说明 |
|------|------|----------|------|
| GET | `/api/health` | - | 健康检查 |
| GET | `/api/destinations` | - | 所有目的地（22 个国内城市） |
| GET | `/api/companions` | - | 6 种同行人群 |
| GET | `/api/budget/estimate` | `destination` | 预算估算（`style`/`factor`/`days`/`customBudget` 可选） |
| GET | `/api/hotels` | `destination` | 酒店列表（含 5 平台比价） |
| GET | `/api/xhs-guides` | `destination` | 小红书热门攻略（`limit`/`sort` 可选） |
| POST | `/api/guide/generate` | `destination`, `days` | 生成完整攻略 |

所有接口返回统一 JSON 结构。失败时返回 `{ success: false, error: string }`。

## 关键业务约束（勿违反）

1. **目的地输入**：必须同时支持自定义文本输入和预定义城市选择（`<input list>` + `<datalist>` 模式）。自定义目的地在后端 fallback 到通用旅行框架，返回 `isCustom: true`。
2. **酒店比价**：每家酒店必须包含 5 个平台（携程 / Booking / Agoda / 美团 / 飞猪）的价格。
3. **酒店等级**：由 `basePrice` 自动派生，不要手动指定：
   - 经济 ≤ ¥600
   - 舒适 ¥600–1,000
   - 高端 ¥1,000–2,000
   - 奢华 > ¥2,000
4. **预算优先级**：用户自定义预算 > 自动估算。`customBudget` 传入时覆盖估算结果。
5. **攻略结构**：必须按天输出 `GuideDay[]`，每天包含上午/下午/晚上行程、`meals`（当日餐食）、`tips`（当日提醒）。不要把餐食和提醒拆成独立模块。
6. **表单渐进披露**：核心 3 字段（目的地 / 天数 / 同行关系）先展示，其余偏好通过可折叠区域展开。不要一次性铺 9+ 字段。
7. **页面流**：Hero → 灵感卡片 → 表单 → 结果，单线流。灵感卡片点击后自动填表并滚动到 `#planner`。

## 代码风格与约定

- TypeScript 严格模式，改动后必须通过 `npm run check`
- 后端 ESM：相对导入必须带 `.js` 后缀（如 `import app from './app.js'`），即使源文件是 `.ts`
- 前端组件模块化，复用 `PlatformPrices.tsx` / `GradeBadge.tsx` 等共享组件，勿重复实现
- 响应式：移动端断点 ≤680px 单列、触摸目标 ≥44px、iOS 安全区 `viewport-fit=cover`
- 深色背景上的文字使用高对比度纯白色，避免 `text-white/40` 之类低透明度导致看不清
- 图标用 `lucide-react`（日出/正午/夜晚用 Sunrise/Sun/Moon，餐食用 Utensils）

## Git 工作流（强制）

**每次做完一个需求都必须提交本地 git 并推送到远程 GitHub，不得积压多个未提交改动。** 流程：

1. `git status` / `git diff` 确认改动范围
2. 按语义化前缀提交：
   - `feat:` 新功能
   - `fix:` 修复
   - `docs:` 文档
   - `chore:` 杂项/配置
   - `refactor:` 重构
3. `git push origin master`（推送到 `git@github.com:cassiewang123/trip-mate.git`）
4. 不要提交 `.env`、`node_modules/`、`dist/`（已被 `.gitignore` 排除）
5. 不要使用 `git add -A`，按文件名添加，避免误入敏感文件
6. 未经用户明确同意，不要执行 `--force` 推送、`reset --hard`、删除分支等破坏性操作

## 禁止事项

- 不要新建 `*.md` 文档文件，除非用户明确要求
- 不要为一次性的简单操作创建抽象/工具函数
- 不要给未改动的代码补注释/类型注解/文档
- 不要添加无法触达的错误处理或向后兼容垫片
- 不要在前后端重复定义类型，统一放 `shared/types.ts`
