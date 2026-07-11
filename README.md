# 出逃计划 · Trip Mate

> AI 旅行攻略生成网站 —— 面向自由行用户的旅行规划工具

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
- 后端：http://localhost:8000/api
- Vite 已配置 `/api` 代理到 8000，前端可直接 fetch `/api/*`

## 生产部署

### 环境变量配置（重要）

项目通过 `.env` 管理环境变量，**`.env` 已被 .gitignore 排除，不会入库**。

```bash
cp .env.example .env   # 本地或服务器上基于示例创建
vi .env                # 填入真实值
```

| 变量 | 说明 | 默认 |
|------|------|------|
| `PORT` | Express 监听端口 | `8000` |
| `NODE_ENV` | 运行环境，生产设为 `production` | — |
| `DATABASE_URL` | 数据库连接串（预留，当前为内存数据） | — |
| `*_API_KEY` | 各平台 API 密钥（预留，接入真实数据源时启用） | — |

> 当前数据全部为内置内存模块，无外部 API 调用，无需密钥即可运行。
> 后续接入携程/Booking 等真实数据源时，将密钥填入 `.env`，切勿提交。

### 方案 A：一键部署脚本（推荐）

仓库提供 `scripts/deploy.sh`，本地构建后通过 rsync 推送到服务器并用 PM2 重启：

```bash
# 前置：本机与服务器已配置 SSH 免密登录，服务器已安装 Node、PM2
bash scripts/deploy.sh root@<服务器IP> /var/www/chutaojihua
```

脚本流程：
1. 本地 `npm install && npm run build`
2. rsync 同步代码（自动排除 `node_modules`、`.git`、`.env`、`dist`、`.trae`）
3. 服务器 `npm install --omit=dev`
4. 服务器检查 `.env`（不存在则从 `.env.example` 复制，需手动修改）
5. PM2 重启 `chutaojihua` 进程

部署后验证：

```bash
curl http://<服务器IP>:8000/api/health    # 期望 {"success":true,"message":"ok"}
pm2 logs chutaojihua                       # 查看日志
pm2 status                                # 查看进程状态
```

### 方案 B：服务器手动部署

```bash
# 服务器上
git clone <repo> /var/www/chutaojihua && cd /var/www/chutaojihua
npm install
npm run build
cp .env.example .env && vi .env           # 配置环境变量
PORT=8000 NODE_ENV=production tsx api/server.ts

# PM2 守护
pm2 start "tsx api/server.ts" --name chutaojihua --env production
pm2 save && pm2 startup                    # 开机自启
```

单进程 Express 同时托管前端 `dist/` 与 `/api/*`，访问 `http://<IP>:8000/` 即前端，`/api/*` 即后端。SPA 前端路由刷新会自动回退到 `index.html`。

### 方案 C：前后端分离 + Nginx 反代

- Nginx 托管 `dist/` 静态资源并做 SPA 回退
- Node 进程只跑 `/api`，Nginx 反代 `/api/*` 到 Node 端口

```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/chutaojihua/dist;

  location / {
    try_files $uri /index.html;           # SPA 回退
  }
  location /api/ {
    proxy_pass http://127.0.0.1:8000;     # 反代到 Node
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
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
curl http://localhost:8000/api/health
curl "http://localhost:8000/api/budget/estimate?destination=中国|云南|昆明&style=1.35&factor=1.25&days=6"
```
