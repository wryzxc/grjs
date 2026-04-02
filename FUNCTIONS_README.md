# Cloudflare Functions API 文档

## 项目结构

```
functions/
├── api/
│   ├── auth/
│   │   └── login.js              # POST /api/auth/login - 用户登录
│   ├── admin/
│   │   ├── messages.js           # GET /api/admin/messages - 获取所有留言
│   │   └── messages/
│   │       └── [id].js           # PUT/DELETE /api/admin/messages/:id - 更新/删除留言
│   ├── projects/
│   │   ├── index.js              # GET/POST /api/projects - 获取/创建项目
│   │   └── [id].js               # GET/PUT/DELETE /api/projects/:id - 项目详情/更新/删除
│   ├── messages/
│   │   └── index.js              # GET/POST /api/messages - 获取/提交留言
│   ├── visit/
│   │   ├── stats.js              # GET /api/visit/stats - 访问统计
│   │   ├── total.js              # GET /api/visit/total - 总访问量
│   │   └── record.js             # POST /api/visit/record - 记录访问
│   └── user-info.js              # GET/PUT /api/user-info - 个人信息
├── database/
│   ├── schema.sql                # 数据库建表语句
│   └── seed.sql                  # 初始化数据
├── utils/
│   ├── jwt.js                    # JWT工具函数
│   └── response.js               # 响应工具函数
└── README.md                     # 本文档
```

## API 接口列表

### 认证接口

#### POST /api/auth/login
用户登录，获取 JWT 令牌。

**请求体：**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**响应：**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### 个人信息接口

#### GET /api/user-info
获取个人信息（公开）。

**响应：**
```json
{
  "id": 1,
  "name": "张三",
  "major": "商务数据分析与应用",
  "school": "广东科学技术职业学院",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "bio": "个人简介...",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### PUT /api/admin/info
更新个人信息（需要认证）。

**请求头：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "name": "张三",
  "major": "商务数据分析与应用",
  "school": "广东科学技术职业学院",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "bio": "个人简介..."
}
```

### 项目接口

#### GET /api/projects
获取所有项目列表（公开）。

**响应：**
```json
[
  {
    "id": 1,
    "name": "电商销售数据分析",
    "period": "2024.01-2024.02",
    "tech": "Python, Pandas, Power BI",
    "result": "识别销售趋势，提高销售额10%",
    "category": "电商数据分析",
    "description": "项目描述...",
    "cover": "/images/project1.jpg",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
]
```

#### POST /api/admin/projects
创建新项目（需要认证）。

**请求头：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "name": "项目名称",
  "period": "2024.01-2024.02",
  "tech": "Python, SQL",
  "result": "项目成果",
  "category": "电商数据分析",
  "description": "项目描述",
  "cover": "/images/project.jpg"
}
```

#### GET /api/projects/:id
获取项目详情（公开）。

#### PUT /api/projects/:id
更新项目（需要认证）。

#### DELETE /api/projects/:id
删除项目（需要认证）。

### 留言接口

#### GET /api/messages
获取审核通过的留言列表（公开）。

#### POST /api/messages
提交新留言（公开）。

**请求体：**
```json
{
  "name": "姓名",
  "email": "email@example.com",
  "company": "公司名称",
  "content": "留言内容"
}
```

#### GET /api/admin/messages
获取所有留言（需要认证）。

#### PUT /api/admin/messages/:id
更新留言状态（需要认证）。

**请求体：**
```json
{
  "status": "approved"
}
```

状态值：`pending`（待审核）、`approved`（已通过）、`rejected`（已拒绝）

#### DELETE /api/admin/messages/:id
删除留言（需要认证）。

### 访问统计接口

#### GET /api/visit/stats
获取访问统计数据（公开）。

**响应：**
```json
[
  { "date": "2024-07-01", "visits": 100 },
  { "date": "2024-07-02", "visits": 150 }
]
```

#### GET /api/visit/total
获取总访问量（公开）。

**响应：**
```json
{
  "count": 370
}
```

#### POST /api/visit/record
记录一次访问（公开）。

**请求体：**
```json
{
  "ip": "127.0.0.1",
  "page": "/"
}
```

## 数据库表结构

### admin（管理员表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| username | TEXT | 用户名 |
| password | TEXT | 密码 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### user_info（个人信息表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| name | TEXT | 姓名 |
| major | TEXT | 专业 |
| school | TEXT | 学校 |
| email | TEXT | 邮箱 |
| phone | TEXT | 电话 |
| bio | TEXT | 个人简介 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### projects（项目作品表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| name | TEXT | 项目名称 |
| period | TEXT | 项目周期 |
| tech | TEXT | 核心技术 |
| result | TEXT | 项目成果 |
| category | TEXT | 项目分类 |
| description | TEXT | 项目描述 |
| cover | TEXT | 封面图片 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### messages（留言表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| name | TEXT | 姓名 |
| email | TEXT | 邮箱 |
| company | TEXT | 公司名称 |
| content | TEXT | 留言内容 |
| status | TEXT | 状态（pending/approved/rejected） |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### visit_stats（访问统计表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| date | DATE | 日期 |
| visits | INTEGER | 访问次数 |
| ip | TEXT | IP地址 |
| page | TEXT | 访问页面 |
| created_at | DATETIME | 创建时间 |

## 部署步骤

### 1. 创建 D1 数据库

```bash
# 创建数据库
wrangler d1 create portfolio-db

# 执行建表语句
wrangler d1 execute portfolio-db --file=./functions/database/schema.sql

# 插入初始化数据
wrangler d1 execute portfolio-db --file=./functions/database/seed.sql
```

### 2. 更新 wrangler.toml

将 `database_id` 替换为实际的数据库 ID。

### 3. 部署到 Cloudflare Pages

```bash
# 构建项目
npm run build

# 部署
wrangler pages deploy dist
```

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

本地开发时，Functions 会自动在 `http://localhost:8788` 运行。

## 安全说明

1. **JWT 密钥**：生产环境请修改 `wrangler.toml` 中的 `JWT_SECRET`
2. **管理员密码**：生产环境应该使用加密密码（如 bcrypt）
3. **CORS**：当前配置允许所有来源，生产环境应该限制为特定域名
4. **输入验证**：所有接口都进行了参数校验，防止 SQL 注入和 XSS 攻击

## 错误码

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
