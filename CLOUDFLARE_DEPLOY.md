# Cloudflare Pages 部署指南

## 项目概述

本项目已适配 Cloudflare Pages 部署，采用前后端同域名部署方案，通过 Cloudflare Functions 提供 API 服务，消除跨域问题。

## 主要适配内容

### 1. Vite 配置 (vite.config.js)
- 设置 `base: './'` 使用相对路径，兼容 pages.dev 和自定义域名
- 配置代码分割优化加载性能
- 保留开发服务器代理配置用于本地开发

### 2. Vue Router 配置 (src/router/index.js)
- 使用 `createWebHistory()` 保持 History 模式
- 添加 404 路由捕获所有未匹配路径
- 添加滚动行为配置

### 3. 路由重写规则 (public/_redirects)
```
/* /index.html 200
```
解决 History 模式刷新 404 问题，所有路由请求重写到 index.html

### 4. API 请求模块 (src/api/request.js)
- 使用相对路径 `/api` 作为基础 URL
- 适配同域名部署，无需跨域配置
- 统一处理认证、错误和响应

### 5. Cloudflare Functions (functions/api/[[path]].js)
- 提供完整的后端 API 服务
- 支持 JWT 认证
- 包含所有业务接口：登录、项目、留言、统计等
- 使用内存存储（可升级至 KV 或 D1 数据库）

## 部署步骤

### 1. 构建项目

```bash
cd frontend
npm install
npm run build
```

### 2. Cloudflare Pages 部署

#### 方式一：通过 Cloudflare Dashboard

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 进入 Pages 页面，点击 "Create a project"
3. 选择 "Upload assets"
4. 上传 `frontend/dist` 目录下的所有文件
5. 项目会自动识别 `_redirects` 文件

#### 方式二：通过 Wrangler CLI

1. 安装 Wrangler
```bash
npm install -g wrangler
```

2. 登录 Cloudflare
```bash
wrangler login
```

3. 部署项目
```bash
cd frontend
wrangler pages deploy dist --project-name=your-project-name
```

### 3. Functions 部署

Functions 文件位于 `frontend/functions/api/[[path]].js`，在部署 Pages 时会自动部署。

## 项目结构

```
frontend/
├── dist/                    # 构建输出目录
├── functions/
│   └── api/
│       └── [[path]].js      # Cloudflare Functions API
├── public/
│   └── _redirects           # 路由重写规则
├── src/
│   ├── api/
│   │   └── request.js       # API 请求封装
│   ├── router/
│   │   └── index.js         # Vue Router 配置
│   └── views/               # 页面组件
├── vite.config.js           # Vite 配置
└── package.json
```

## API 接口列表

### 认证接口
- `POST /api/auth/login` - 用户登录

### 用户信息接口
- `GET /api/user-info` - 获取个人信息
- `PUT /api/admin/info` - 更新个人信息

### 项目接口
- `GET /api/projects` - 获取项目列表
- `GET /api/projects/:id` - 获取项目详情
- `POST /api/admin/projects` - 创建项目
- `PUT /api/projects/:id` - 更新项目
- `DELETE /api/projects/:id` - 删除项目

### 留言接口
- `GET /api/messages` - 获取审核通过的留言
- `POST /api/messages` - 提交留言
- `GET /api/admin/messages` - 获取所有留言（需认证）
- `PUT /api/admin/messages/:id` - 更新留言状态（需认证）
- `DELETE /api/admin/messages/:id` - 删除留言（需认证）

### 访问统计接口
- `GET /api/visit/stats` - 获取访问统计
- `GET /api/visit/total` - 获取总访问量
- `POST /api/visit/record` - 记录访问

## 默认账号

- 用户名：`admin`
- 密码：`admin123`

## 本地开发

```bash
cd frontend
npm install
npm run dev
```

本地开发时使用 Vite 代理，API 请求会自动转发到 `http://localhost:8000`

## 生产环境优化

### 1. 数据库升级
当前使用内存存储，生产环境建议升级至：
- **Cloudflare KV**: 键值存储，适合配置数据
- **Cloudflare D1**: SQLite 数据库，适合结构化数据

### 2. 安全加固
- 修改默认管理员密码
- 使用环境变量存储 JWT 密钥
- 启用 Cloudflare 安全防护

### 3. 性能优化
- 启用 Cloudflare CDN 缓存
- 配置浏览器缓存策略
- 开启自动压缩

## 注意事项

1. **History 模式**: 已通过 `_redirects` 文件解决刷新 404 问题
2. **API 路径**: 所有 API 请求使用相对路径 `/api/*`
3. **跨域问题**: 同域名部署已消除跨域问题
4. **Functions 限制**: 免费版有每日请求次数限制

## 故障排查

### 页面刷新 404
- 检查 `_redirects` 文件是否正确部署
- 确认文件路径为 `/* /index.html 200`

### API 请求失败
- 检查 Functions 是否正确部署
- 查看 Functions 日志排查错误
- 确认 API 路径以 `/api` 开头

### 静态资源加载失败
- 检查 `vite.config.js` 中的 `base` 配置
- 确认使用相对路径 `./`

## 升级指南

### 添加真实数据库

1. 创建 D1 数据库
```bash
wrangler d1 create your-database
```

2. 更新 Functions 代码，使用 D1 数据库替代内存存储

3. 配置数据库绑定
```toml
# wrangler.toml
[[d1_databases]]
binding = "DB"
database_name = "your-database"
database_id = "your-database-id"
```

### 自定义域名

1. 在 Cloudflare Dashboard 中添加自定义域名
2. 修改 DNS 记录指向 Pages 项目
3. 无需修改代码，相对路径会自动适配

## 技术支持

- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)
- [Cloudflare Functions 文档](https://developers.cloudflare.com/workers/)
- [Vue Router History 模式](https://router.vuejs.org/guide/essentials/history-mode.html)
