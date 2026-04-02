/**
 * Cloudflare D1 数据库初始化数据
 * 包含默认管理员账号和示例数据
 */

-- 插入默认管理员账号
-- 密码: admin123 (生产环境应该使用加密密码)
INSERT OR IGNORE INTO admin (id, username, password) VALUES (1, 'admin', 'admin123');

-- 插入个人信息
INSERT OR IGNORE INTO user_info (id, name, major, school, email, phone, bio) VALUES (
    1, 
    '张三', 
    '商务数据分析与应用', 
    '广东科学技术职业学院',
    'zhangsan@example.com',
    '13800138000',
    '我是一名商务数据分析与应用专业的应届毕业生，具备扎实的数据分析能力和全栈开发基础，擅长使用Python、SQL和数据可视化工具解决业务问题。'
);

-- 插入示例项目数据
INSERT OR IGNORE INTO projects (id, name, period, tech, result, category, description, cover) VALUES 
(
    1,
    '电商销售数据分析',
    '2024.01-2024.02',
    'Python, Pandas, Power BI',
    '识别销售趋势，提高销售额10%',
    '电商数据分析',
    '分析电商平台销售数据，识别销售趋势和热点商品，为运营决策提供数据支持。',
    '/images/project1.jpg'
),
(
    2,
    '用户行为分析',
    '2024.03-2024.04',
    'SQL, Tableau',
    '构建用户画像，提高留存率15%',
    '用户运营分析',
    '分析用户行为数据，构建用户画像，优化运营策略，提升用户留存。',
    '/images/project2.jpg'
),
(
    3,
    '市场调研报告',
    '2024.05-2024.06',
    'Excel, SPSS',
    '提供市场进入策略建议',
    '市场调研分析',
    '针对某行业进行市场调研，分析市场趋势和竞争格局，提供市场进入策略建议。',
    '/images/project3.jpg'
);

-- 插入示例留言数据
INSERT OR IGNORE INTO messages (id, name, email, company, content, status) VALUES 
(
    1,
    '招聘经理',
    'hr@example.com',
    '科技公司',
    '你的作品集很专业，我们正在招聘数据分析岗位，希望能进一步了解你。',
    'approved'
),
(
    2,
    'HR',
    'hr@company.com',
    '电商公司',
    '我们需要数据分析人才，你的技能很符合我们的要求。',
    'approved'
);

-- 插入示例访问统计数据
INSERT OR IGNORE INTO visit_stats (date, visits, ip, page) VALUES 
('2024-07-01', 100, '127.0.0.1', '/'),
('2024-07-02', 150, '127.0.0.1', '/projects'),
('2024-07-03', 120, '127.0.0.1', '/skills');
