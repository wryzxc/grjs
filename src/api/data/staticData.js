/**
 * 静态数据文件
 * 集中管理所有静态数据，方便维护和修改
 */

// 静态项目数据
export const projectsData = [
  {
    id: 1,
    name: '电商销售数据分析',
    period: '2024.01-2024.02',
    tech: 'Python, Pandas, Power BI',
    result: '识别销售趋势，提高销售额10%',
    category: '电商数据分析',
    description: '分析电商平台销售数据，识别销售趋势和热点商品，为运营决策提供数据支持。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%234facfe"/><stop offset="100%25" style="stop-color:%2300f2fe"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g1)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">电商销售数据分析</text></svg>',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: 2,
    name: '用户行为分析',
    period: '2024.03-2024.04',
    tech: 'SQL, Tableau',
    result: '构建用户画像，提高留存率15%',
    category: '用户运营分析',
    description: '分析用户行为数据，构建用户画像，优化运营策略，提升用户留存。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g2" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23a18cd1"/><stop offset="100%25" style="stop-color:%23fbc2eb"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g2)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">用户行为分析</text></svg>',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-04-01')
  },
  {
    id: 3,
    name: '市场调研报告',
    period: '2024.05-2024.06',
    tech: 'Excel, SPSS',
    result: '提供市场进入策略建议',
    category: '市场调研分析',
    description: '针对某行业进行市场调研，分析市场趋势和竞争格局，提供市场进入策略建议。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g3" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%2343e97b"/><stop offset="100%25" style="stop-color:%2338f9d7"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g3)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">市场调研报告</text></svg>',
    createdAt: new Date('2024-06-01'),
    updatedAt: new Date('2024-06-01')
  },
  {
    id: 4,
    name: '业务复盘分析',
    period: '2024.07-2024.08',
    tech: 'Power BI, Python',
    result: '优化业务流程，降低成本8%',
    category: '业务复盘分析',
    description: '对公司业务进行全面复盘分析，识别问题和优化机会，提出改进建议。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g4" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23fa709a"/><stop offset="100%25" style="stop-color:%23fee140"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g4)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">业务复盘分析</text></svg>',
    createdAt: new Date('2024-08-01'),
    updatedAt: new Date('2024-08-01')
  },
  {
    id: 5,
    name: '销售预测模型',
    period: '2024.09-2024.10',
    tech: 'Python, Scikit-learn',
    result: '预测准确率达到95%',
    category: '电商数据分析',
    description: '构建销售预测模型，基于历史数据预测未来销售趋势，为库存管理提供决策支持。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g5" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23a8edea"/><stop offset="100%25" style="stop-color:%23fed6e3"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g5)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">销售预测模型</text></svg>',
    createdAt: new Date('2024-10-01'),
    updatedAt: new Date('2024-10-01')
  },
  {
    id: 6,
    name: '用户分群分析',
    period: '2024.11-2024.12',
    tech: 'Python, K-Means, Tableau',
    result: '实现精准营销，转化率提升20%',
    category: '用户运营分析',
    description: '基于用户行为特征进行聚类分群，识别不同用户群体需求，制定差异化营销策略。',
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g6" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23d299c2"/><stop offset="100%25" style="stop-color:%23fef9d7"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g6)"/><text x="400" y="220" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">用户分群分析</text></svg>',
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-01')
  }
]

// 静态个人信息数据
export const userInfoData = {
  id: 1,
  name: '李金勇',
  major: '商务数据分析与应用',
  school: '广东科学技术职业学院',
  email: 'lijinyong@example.com',
  phone: '13800138000',
  bio: '我是24届商务数据分析与应用专业的毕业生，具备扎实的数据分析能力和全栈开发基础。擅长使用Python、SQL和数据可视化工具解决业务问题，能够从数据中提取有价值的洞察并转化为业务决策。在校期间参与多个数据分析项目，积累了丰富的实践经验。',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01')
}

// 静态留言数据
export const messagesData = [
  {
    id: 1,
    name: '招聘经理',
    email: 'hr@example.com',
    company: '科技公司',
    content: '你的作品集很专业，我们正在招聘数据分析岗位，希望能进一步了解你。',
    status: 'approved',
    createdAt: new Date('2024-07-01'),
    updatedAt: new Date('2024-07-01')
  },
  {
    id: 2,
    name: 'HR',
    email: 'hr@company.com',
    company: '电商公司',
    content: '我们需要数据分析人才，你的技能很符合我们的要求。',
    status: 'approved',
    createdAt: new Date('2024-07-02'),
    updatedAt: new Date('2024-07-02')
  },
  {
    id: 3,
    name: '技术总监',
    email: 'tech@startup.com',
    company: '创业公司',
    content: '你的项目经验很丰富，特别是数据分析方面的技能，我们正在寻找这样的人才。',
    status: 'approved',
    createdAt: new Date('2024-07-03'),
    updatedAt: new Date('2024-07-03')
  }
]

// 静态访问统计数据
export const statsData = [
  { date: '2024-07-01', visits: 100 },
  { date: '2024-07-02', visits: 150 },
  { date: '2024-07-03', visits: 120 },
  { date: '2024-07-04', visits: 180 },
  { date: '2024-07-05', visits: 200 },
  { date: '2024-07-06', visits: 160 },
  { date: '2024-07-07', visits: 130 }
]

// 静态技能数据
export const skillsData = {
  core: [
    { name: 'Python数据分析', level: 90, duration: 24 },
    { name: 'SQL数据查询', level: 85, duration: 20 },
    { name: '数据可视化', level: 80, duration: 18 },
    { name: '统计分析', level: 75, duration: 16 },
    { name: '机器学习基础', level: 65, duration: 12 }
  ],
  tools: [
    { name: 'Power BI', level: 85 },
    { name: 'Tableau', level: 75 },
    { name: 'Excel', level: 90 },
    { name: 'SPSS', level: 70 },
    { name: 'R语言', level: 60 }
  ],
  business: [
    { name: '业务理解', level: 80 },
    { name: '市场分析', level: 75 },
    { name: '运营分析', level: 85 },
    { name: '用户分析', level: 80 },
    { name: '销售分析', level: 75 }
  ],
  development: [
    { name: 'Vue3', level: 70 },
    { name: 'Node.js', level: 65 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'JavaScript', level: 75 },
    { name: 'Git', level: 70 }
  ]
}

// 静态仪表盘数据
export const dashboardData = {
  sales: {
    total: 1250000,
    trend: [120000, 135000, 110000, 145000, 160000, 180000, 200000],
    categories: [
      { name: '电子产品', value: 450000 },
      { name: '服装', value: 300000 },
      { name: '家居', value: 250000 },
      { name: '其他', value: 250000 }
    ],
    regions: [
      { name: '华东', value: 400000 },
      { name: '华南', value: 350000 },
      { name: '华北', value: 250000 },
      { name: '其他', value: 250000 }
    ],
    users: {
      new: 1200,
      active: 8500,
      retention: 65
    }
  }
}
