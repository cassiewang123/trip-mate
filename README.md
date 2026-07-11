# 出逃计划 · AI 旅行攻略生成

面向自由行用户的 AI 旅行攻略生成网站。用户选择目的地、日期、预算、天数、同行关系和旅行偏好后，AI 即时生成每日路线、酒店推荐、预算拆解、小红书热门攻略参考和避坑提醒。

## 技术栈

- **前端**：React 18 + TypeScript + Vite + Tailwind CSS + zustand + react-router-dom + lucide-react
- **后端**：Express 4 + TypeScript（ESM）
- **数据层**：内存数据模块（结构化 TypeScript 模块，可平滑迁移 SQLite/PostgreSQL）

## 目录结构

```
chutaojihua/
├── api/                      # 后端 Express
│   ├── data/                 # 目的地 / 同行人群 / 偏好 / 小红书 数据
│   ├── services/             # 业务服务层
│   ├── routes/index.ts       # API 路由
│   ├── app.ts                # Express 应用（含静态托管 dist/）
│   └── server.ts             # 本地开发入口
├── src/                      # 前端 React
│   ├── components/           # 组件
│   ├── data/                 # 前端偏好数据
│   ├── hooks/                # 自定义 hooks
│   ├── lib/                  # api / format 工具
│   ├── pages/Home.tsx        # 首页
│   └── store/appStore.ts     # zustand 全局状态
├── shared/types.ts           # 前后端共享类型
└── .trae/documents/          # PRD 与技术架构文档
```

## API 一览

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/destinations` | 所有目的地选项（国家/省/城市） |
| GET | `/api/companions` | 6 种同行人群选项 |
| GET | `/api/budget/estimate?destination=&style=&factor=&days=` | 快速预算估算 |
| POST | `/api/guide/generate` | 生成完整 AI 攻略 |
| GET | `/api/xhs-guides?destination=&limit=&sort=` | 小红书 Top 5 攻略 |

## 本地开发

```bash
npm install
npm run dev
```

- 前端：http://localhost:5173/
- 后端：http://localhost:3001/api
- Vite 已配置 `/api` 代理到 3001，前端可直接 fetch `/api/*`

## 生产部署

### 方案 A：单进程（推荐，最简单）

`npm run build` 后由 Express 同时托管前端静态资源和 API，单端口暴露：

```bash
npm install        # 服务器上安装依赖
npm run build      # 构建前端到 dist/
PORT=3001 tsx api/server.ts   # 或编译后用 node 运行
# 访问 http://your-server:3001/ 即前端，/api/* 即后端
```

可用 PM2 守护：

```bash
pm2 start "tsx api/server.ts" --name chutaojihua --env production
```

### 方案 B：前后端分离部署

- Nginx 托管 `dist/` 静态资源
- Node 进程只跑 `/api`，Nginx 反代 `/api/*` 到 Node 端口

```nginx
server {
  listen 80;
  root /path/to/chutaojihua/dist;
  location / { try_files $uri /index.html; }
  location /api/ { proxy_pass http://127.0.0.1:3001; }
}
```

## 小程序兼容

当前为响应式 Web，移动端断点已细化（≤680px 单列、触摸目标 ≥44px、iOS 安全区 `viewport-fit=cover`）。
后续可基于同一套 `/api` 用 Taro / uni-app 封装小程序壳，无需改动后端。

## 测试

```bash
# 类型检查
npm run check

# 接口自测（后端启动后）
curl http://localhost:3001/api/health
curl "http://localhost:3001/api/budget/estimate?destination=中国|云南|昆明&style=1.35&factor=1.25&days=6"
```
