/**
 * Cloudflare Functions API路由处理
 * 适配同域名部署，消除跨域问题
 * 所有API请求通过 /api/* 路径访问
 */

// 模拟数据存储（实际项目中可以使用Cloudflare KV或D1数据库）
const mockData = {
  // 管理员数据
  admin: {
    id: 1,
    username: 'admin',
    password: 'admin123' // 实际项目中应该使用加密密码
  },
  
  // 个人信息
  userInfo: {
    id: 1,
    name: '张三',
    major: '商务数据分析与应用',
    school: '广东科学技术职业学院',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    bio: '我是一名商务数据分析与应用专业的应届毕业生，具备扎实的数据分析能力和全栈开发基础，擅长使用Python、SQL和数据可视化工具解决业务问题。',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  
  // 项目数据
  projects: [
    {
      id: 1,
      name: '电商销售数据分析',
      period: '2024.01-2024.02',
      tech: 'Python, Pandas, Power BI',
      result: '识别销售趋势，提高销售额10%',
      category: '电商数据分析',
      description: '分析电商平台销售数据，识别销售趋势和热点商品',
      cover: '/images/project1.jpg',
      createdAt: '2024-02-01T00:00:00.000Z',
      updatedAt: '2024-02-01T00:00:00.000Z'
    },
    {
      id: 2,
      name: '用户行为分析',
      period: '2024.03-2024.04',
      tech: 'SQL, Tableau',
      result: '构建用户画像，提高留存率15%',
      category: '用户运营分析',
      description: '分析用户行为数据，构建用户画像，优化运营策略',
      cover: '/images/project2.jpg',
      createdAt: '2024-04-01T00:00:00.000Z',
      updatedAt: '2024-04-01T00:00:00.000Z'
    },
    {
      id: 3,
      name: '市场调研报告',
      period: '2024.05-2024.06',
      tech: 'Excel, SPSS',
      result: '提供市场进入策略建议',
      category: '市场调研分析',
      description: '针对某行业进行市场调研，分析市场趋势和竞争格局',
      cover: '/images/project3.jpg',
      createdAt: '2024-06-01T00:00:00.000Z',
      updatedAt: '2024-06-01T00:00:00.000Z'
    }
  ],
  
  // 留言数据
  messages: [
    {
      id: 1,
      name: '招聘经理',
      email: 'hr@example.com',
      company: '科技公司',
      content: '你的作品集很专业，我们正在招聘数据分析岗位，希望能进一步了解你。',
      status: 'approved',
      createdAt: '2024-07-01T00:00:00.000Z',
      updatedAt: '2024-07-01T00:00:00.000Z'
    },
    {
      id: 2,
      name: 'HR',
      email: 'hr@company.com',
      company: '电商公司',
      content: '我们需要数据分析人才，你的技能很符合我们的要求。',
      status: 'approved',
      createdAt: '2024-07-02T00:00:00.000Z',
      updatedAt: '2024-07-02T00:00:00.000Z'
    }
  ],
  
  // 访问统计
  stats: {
    totalVisits: 370,
    dailyStats: [
      { date: '2024-07-01', visits: 100 },
      { date: '2024-07-02', visits: 150 },
      { date: '2024-07-03', visits: 120 }
    ]
  }
}

/**
 * 生成JWT令牌（简化版）
 * 实际项目中应该使用更安全的JWT库
 */
function generateToken(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = btoa(JSON.stringify({
    ...payload,
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24小时过期
  }))
  const signature = btoa('mock-signature') // 实际项目中应该使用密钥签名
  return `${header}.${body}.${signature}`
}

/**
 * 验证JWT令牌
 */
function verifyToken(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1]))
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return payload
  } catch {
    return null
  }
}

/**
 * 主处理函数
 */
export async function onRequest(context) {
  const { request, params } = context
  const path = params.path || []
  const url = new URL(request.url)
  
  // 设置CORS头（同域名下其实不需要，但保留以防万一）
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Content-Type': 'application/json'
  }
  
  // 处理OPTIONS预检请求
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }
  
  try {
    // 解析请求体
    let body = {}
    if (request.method !== 'GET' && request.method !== 'DELETE') {
      try {
        body = await request.json()
      } catch {
        body = {}
      }
    }
    
    // 获取认证token
    const authHeader = request.headers.get('Authorization')
    const token = authHeader ? authHeader.replace('Bearer ', '') : null
    const user = token ? verifyToken(token) : null
    
    // 路由分发
    const route = path.join('/')
    
    // 登录接口 - 不需要认证
    if (route === 'auth/login' && request.method === 'POST') {
      const { username, password } = body
      if (username === mockData.admin.username && password === mockData.admin.password) {
        const token = generateToken({ id: mockData.admin.id, username })
        return new Response(JSON.stringify({ token }), { headers: corsHeaders })
      }
      return new Response(JSON.stringify({ message: '账号或密码错误' }), {
        status: 401,
        headers: corsHeaders
      })
    }
    
    // 以下接口需要认证
    if (route.startsWith('admin/') && !user) {
      return new Response(JSON.stringify({ message: '未授权' }), {
        status: 401,
        headers: corsHeaders
      })
    }
    
    // 个人信息接口
    if (route === 'user-info' || route === 'admin/info') {
      if (request.method === 'GET') {
        return new Response(JSON.stringify(mockData.userInfo), { headers: corsHeaders })
      }
      if (request.method === 'PUT') {
        mockData.userInfo = { ...mockData.userInfo, ...body, updatedAt: new Date().toISOString() }
        return new Response(JSON.stringify(mockData.userInfo), { headers: corsHeaders })
      }
    }
    
    // 项目接口
    if (route === 'projects' || route === 'admin/projects') {
      if (request.method === 'GET') {
        return new Response(JSON.stringify(mockData.projects), { headers: corsHeaders })
      }
      if (request.method === 'POST') {
        const newProject = {
          id: mockData.projects.length + 1,
          ...body,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        mockData.projects.push(newProject)
        return new Response(JSON.stringify(newProject), { headers: corsHeaders })
      }
    }
    
    // 单个项目接口
    const projectMatch = route.match(/^projects\/(\d+)$/)
    if (projectMatch) {
      const id = parseInt(projectMatch[1])
      const index = mockData.projects.findIndex(p => p.id === id)
      
      if (request.method === 'GET') {
        if (index !== -1) {
          return new Response(JSON.stringify(mockData.projects[index]), { headers: corsHeaders })
        }
        return new Response(JSON.stringify({ message: '项目不存在' }), {
          status: 404,
          headers: corsHeaders
        })
      }
      
      if (request.method === 'PUT') {
        if (index !== -1) {
          mockData.projects[index] = {
            ...mockData.projects[index],
            ...body,
            updatedAt: new Date().toISOString()
          }
          return new Response(JSON.stringify(mockData.projects[index]), { headers: corsHeaders })
        }
        return new Response(JSON.stringify({ message: '项目不存在' }), {
          status: 404,
          headers: corsHeaders
        })
      }
      
      if (request.method === 'DELETE') {
        if (index !== -1) {
          mockData.projects.splice(index, 1)
          return new Response(JSON.stringify({ message: '删除成功' }), { headers: corsHeaders })
        }
        return new Response(JSON.stringify({ message: '项目不存在' }), {
          status: 404,
          headers: corsHeaders
        })
      }
    }
    
    // 留言接口
    if (route === 'messages') {
      if (request.method === 'GET') {
        const approvedMessages = mockData.messages.filter(m => m.status === 'approved')
        return new Response(JSON.stringify(approvedMessages), { headers: corsHeaders })
      }
      if (request.method === 'POST') {
        const newMessage = {
          id: mockData.messages.length + 1,
          ...body,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        mockData.messages.push(newMessage)
        return new Response(JSON.stringify(newMessage), { headers: corsHeaders })
      }
    }
    
    // 管理端留言接口
    if (route === 'admin/messages') {
      if (request.method === 'GET') {
        return new Response(JSON.stringify(mockData.messages), { headers: corsHeaders })
      }
    }
    
    // 单个留言接口
    const messageMatch = route.match(/^admin\/messages\/(\d+)$/)
    if (messageMatch) {
      const id = parseInt(messageMatch[1])
      const index = mockData.messages.findIndex(m => m.id === id)
      
      if (request.method === 'PUT') {
        if (index !== -1) {
          mockData.messages[index] = {
            ...mockData.messages[index],
            ...body,
            updatedAt: new Date().toISOString()
          }
          return new Response(JSON.stringify(mockData.messages[index]), { headers: corsHeaders })
        }
        return new Response(JSON.stringify({ message: '留言不存在' }), {
          status: 404,
          headers: corsHeaders
        })
      }
      
      if (request.method === 'DELETE') {
        if (index !== -1) {
          mockData.messages.splice(index, 1)
          return new Response(JSON.stringify({ message: '删除成功' }), { headers: corsHeaders })
        }
        return new Response(JSON.stringify({ message: '留言不存在' }), {
          status: 404,
          headers: corsHeaders
        })
      }
    }
    
    // 访问统计接口
    if (route === 'visit/stats') {
      if (request.method === 'GET') {
        return new Response(JSON.stringify(mockData.stats.dailyStats), { headers: corsHeaders })
      }
    }
    
    if (route === 'visit/total') {
      if (request.method === 'GET') {
        return new Response(JSON.stringify({ count: mockData.stats.totalVisits }), { headers: corsHeaders })
      }
    }
    
    if (route === 'visit/record' && request.method === 'POST') {
      mockData.stats.totalVisits++
      return new Response(JSON.stringify({ message: '记录成功' }), { headers: corsHeaders })
    }
    
    // 404响应
    return new Response(JSON.stringify({ message: '接口不存在' }), {
      status: 404,
      headers: corsHeaders
    })
    
  } catch (error) {
    return new Response(JSON.stringify({ message: '服务器错误', error: error.message }), {
      status: 500,
      headers: corsHeaders
    })
  }
}
