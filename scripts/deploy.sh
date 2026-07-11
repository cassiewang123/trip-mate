#!/usr/bin/env bash
# ============================================================
# 出逃计划 · Trip Mate 远程部署脚本
# 用法：
#   bash scripts/deploy.sh [user@host] [deploy_dir]
# 示例：
#   bash scripts/deploy.sh root@123.45.67.89 /var/www/chutaojihua
# 本地构建产物后通过 rsync 推送到服务器，再用 PM2 重启进程。
# ------------------------------------------------------------

set -euo pipefail

# 参数解析
REMOTE="${1:-root@127.0.0.1}"
DEPLOY_DIR="${2:-/var/www/chutaojihua}"

echo "==> 目标服务器: $REMOTE"
echo "==> 部署目录:   $DEPLOY_DIR"

# 1. 本地构建
echo "==> [1/4] 安装依赖并构建前端"
npm install
npm run build

# 2. 同步代码到服务器（排除本地依赖、环境变量、IDE 文件）
echo "==> [2/4] 同步代码到服务器"
rsync -avz --delete \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude '.env' \
  --exclude '.trae' \
  --exclude 'dist' \
  --exclude '.DS_Store' \
  ./ "$REMOTE:$DEPLOY_DIR/"

# 3. 在服务器上安装依赖并准备 .env
echo "==> [3/4] 服务器安装依赖"
ssh "$REMOTE" "cd $DEPLOY_DIR && npm install --omit=dev"

echo "==> [3.5/4] 检查服务器 .env"
ssh "$REMOTE" "cd $DEPLOY_DIR && test -f .env || cp .env.example .env && echo '.env 已就绪（请按需修改）'"

# 4. 用 PM2 重启进程
echo "==> [4/4] 通过 PM2 重启"
ssh "$REMOTE" "cd $DEPLOY_DIR && \
  pm2 delete chutaojihua 2>/dev/null || true; \
  pm2 start 'tsx api/server.ts' --name chutaojihua --env production; \
  pm2 save"

echo "==> 部署完成"
echo "    访问: http://<服务器IP>:8000/"
echo "    健康检查: http://<服务器IP>:8000/api/health"
echo "    日志: pm2 logs chutaojihua"
