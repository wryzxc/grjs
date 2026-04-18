<template>
  <MainLayout>
    <div class="course-detail-container" v-loading="loading">
      <!-- 课程头部信息 -->
      <div class="course-header" v-if="course">
        <!-- 课程封面图片 -->
        <div class="course-cover">
          <img :src="course.coverImage" :alt="course.name" />
        </div>
        <div class="course-icon">
          <el-icon :size="60"><component :is="course.icon" /></el-icon>
        </div>
        <h1 class="course-title">{{ course.name }}</h1>
        <p class="course-subtitle">{{ course.subtitle }}</p>
        <div class="course-meta">
          <el-tag effect="dark" type="primary" size="large">
            <el-icon><Clock /></el-icon>
            {{ course.duration }}
          </el-tag>
          <el-tag effect="dark" type="success" size="large">
            <el-icon><User /></el-icon>
            {{ course.level }}
          </el-tag>
          <el-tag effect="dark" type="warning" size="large">
            <el-icon><Collection /></el-icon>
            {{ course.modules }} 个模块
          </el-tag>
        </div>
      </div>

      <!-- 课程介绍 -->
      <div class="course-section" v-if="course">
        <h2 class="section-title">
          <el-icon><InfoFilled /></el-icon>
          课程介绍
        </h2>
        <div class="section-content">
          <p class="description">{{ course.description }}</p>
        </div>
      </div>

      <!-- 学习目标 -->
      <div class="course-section" v-if="course">
        <h2 class="section-title">
          <el-icon><Aim /></el-icon>
          学习目标
        </h2>
        <div class="section-content">
          <ul class="objectives-list">
            <li v-for="(obj, index) in course.objectives" :key="index">
              <el-icon class="check-icon"><CircleCheckFilled /></el-icon>
              <span>{{ obj }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 课程大纲 -->
      <div class="course-section" v-if="course">
        <h2 class="section-title">
          <el-icon><List /></el-icon>
          课程大纲
        </h2>
        <div class="section-content">
          <el-collapse v-model="activeModules" class="module-collapse">
            <el-collapse-item
              v-for="(module, index) in course.modulesList"
              :key="index"
              :name="index"
            >
              <template #title>
                <div class="module-title">
                  <span class="module-number">模块 {{ index + 1 }}</span>
                  <span class="module-name">{{ module.name }}</span>
                </div>
              </template>
              <ul class="lesson-list">
                <li v-for="(lesson, lIndex) in module.lessons" :key="lIndex">
                  <el-icon class="lesson-icon"><VideoPlay /></el-icon>
                  <span>{{ lesson }}</span>
                </li>
              </ul>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>

      <!-- 适用人群 -->
      <div class="course-section" v-if="course">
        <h2 class="section-title">
          <el-icon><Avatar /></el-icon>
          适用人群
        </h2>
        <div class="section-content">
          <div class="audience-grid">
            <div
              v-for="(audience, index) in course.audience"
              :key="index"
              class="audience-card"
            >
              <el-icon class="audience-icon"><UserFilled /></el-icon>
              <p>{{ audience }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 返回按钮 -->
      <div class="back-button-container">
        <el-button type="primary" size="large" @click="goBack">
          <el-icon><Back /></el-icon>
          返回首页
        </el-button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import { ElMessage } from 'element-plus'
import {
  Clock, User, Collection, InfoFilled, Aim, List,
  CircleCheckFilled, VideoPlay, Avatar, UserFilled, Back,
  Monitor, DataAnalysis, PieChart, TrendCharts,
  Document, Histogram
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const activeModules = ref([0])
const course = ref(null)

// 课程数据
const coursesData = {
  'Python': {
    name: 'Python 数据分析',
    subtitle: '掌握 Python 数据处理与分析核心技能',
    icon: 'Monitor',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="g1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%234facfe"/><stop offset="100%25" style="stop-color:%2300f2fe"/></linearGradient></defs><rect width="800" height="300" fill="url(%23g1)"/><text x="400" y="165" font-family="sans-serif" font-size="42" fill="white" text-anchor="middle" font-weight="bold">Python 数据分析</text></svg>',
    duration: '40 课时',
    level: '初级 - 中级',
    modules: 6,
    description: '本课程系统讲解 Python 在数据分析领域的应用，从基础语法到高级数据处理技巧。通过学习 Pandas、NumPy 等核心库，您将能够高效地进行数据清洗、转换和分析，为后续的商业分析和数据可视化打下坚实基础。',
    objectives: [
      '掌握 Python 基础语法和编程思维',
      '熟练使用 Pandas 进行数据处理和分析',
      '能够使用 NumPy 进行数值计算',
      '掌握数据清洗和预处理的标准流程',
      '能够独立完成数据分析项目'
    ],
    modulesList: [
      {
        name: 'Python 基础入门',
        lessons: ['Python 环境搭建', '变量与数据类型', '流程控制语句', '函数与模块', '文件操作']
      },
      {
        name: 'NumPy 数值计算',
        lessons: ['数组创建与操作', '数组索引与切片', '数学运算与统计', '线性代数基础', '随机数生成']
      },
      {
        name: 'Pandas 数据处理',
        lessons: ['Series 与 DataFrame', '数据读取与写入', '数据选择与过滤', '数据清洗与转换', '数据聚合与分组']
      },
      {
        name: '数据可视化基础',
        lessons: ['Matplotlib 基础', 'Seaborn 统计图表', '散点图与折线图', '柱状图与饼图', '图表美化技巧']
      },
      {
        name: '数据分析实战',
        lessons: ['销售数据分析', '用户行为分析', '市场调研分析', '时间序列分析', '数据报告撰写']
      },
      {
        name: '进阶技巧与项目',
        lessons: ['性能优化技巧', '自动化数据处理', 'API 数据获取', '综合项目实战', '课程总结与展望']
      }
    ],
    audience: [
      '零基础想要学习数据分析的初学者',
      '需要提升数据处理效率的职场人士',
      '商务数据分析专业的学生',
      '希望转行数据分析的职场新人'
    ]
  },
  'SQL': {
    name: 'SQL 数据库查询',
    subtitle: '精通关系型数据库查询与管理',
    icon: 'DataAnalysis',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="g2" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23a18cd1"/><stop offset="100%25" style="stop-color:%23fbc2eb"/></linearGradient></defs><rect width="800" height="300" fill="url(%23g2)"/><text x="400" y="140" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">SQL 数据库查询</text></svg>',
    duration: '30 课时',
    level: '初级 - 中级',
    modules: 5,
    description: 'SQL 是数据分析领域的核心技能。本课程从 SQL 基础语法开始，逐步深入到复杂查询、数据聚合和性能优化。通过大量实战练习，您将能够熟练编写高效 SQL 查询，从数据库中提取有价值的业务数据。',
    objectives: [
      '掌握 SQL 基础语法和查询结构',
      '熟练使用多表连接和子查询',
      '能够进行数据聚合和统计分析',
      '掌握窗口函数的使用方法',
      '能够优化 SQL 查询性能'
    ],
    modulesList: [
      {
        name: 'SQL 基础入门',
        lessons: ['数据库概念介绍', 'SELECT 基础查询', 'WHERE 条件过滤', 'ORDER BY 排序', 'LIMIT 限制结果']
      },
      {
        name: '高级查询技巧',
        lessons: ['多表连接 JOIN', '内连接与外连接', '自连接查询', '子查询基础', '相关子查询']
      },
      {
        name: '数据聚合与分析',
        lessons: ['聚合函数使用', 'GROUP BY 分组', 'HAVING 条件过滤', 'ROLLUP 与 CUBE', '统计分析实战']
      },
      {
        name: '窗口函数',
        lessons: ['窗口函数概念', 'ROW_NUMBER 排名', '聚合窗口函数', '偏移窗口函数', '窗口函数实战']
      },
      {
        name: '性能优化与实战',
        lessons: ['索引原理与使用', '查询优化技巧', '执行计划分析', '商业数据查询实战', '综合项目练习']
      }
    ],
    audience: [
      '需要处理数据库数据的数据分析师',
      '希望提升查询效率的开发人员',
      '商务数据分析专业的学生',
      '需要自学 SQL 的职场人士'
    ]
  },
  'Power BI': {
    name: 'Power BI 数据可视化',
    subtitle: '构建交互式商业智能报表',
    icon: 'PieChart',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="g3" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%2343e97b"/><stop offset="100%25" style="stop-color:%2338f9d7"/></linearGradient></defs><rect width="800" height="300" fill="url(%23g3)"/><text x="400" y="140" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">Power BI 数据可视化</text></svg>',
    duration: '35 课时',
    level: '初级 - 中级',
    modules: 5,
    description: 'Power BI 是微软推出的商业智能工具，能够将数据转化为直观的可视化报表。本课程将教您如何使用 Power BI 连接数据源、创建数据模型、设计交互式仪表板，并发布专业的商业报表。',
    objectives: [
      '掌握 Power BI Desktop 的基本操作',
      '能够连接多种数据源并创建数据模型',
      '熟练使用 DAX 公式进行数据计算',
      '设计美观且实用的交互式仪表板',
      '能够发布和共享 Power BI 报表'
    ],
    modulesList: [
      {
        name: 'Power BI 基础入门',
        lessons: ['Power BI 简介与安装', '界面功能概览', '数据导入基础', '基础图表创建', '报表设计原则']
      },
      {
        name: '数据建模与清洗',
        lessons: ['数据关系建立', '数据清洗技巧', '查询编辑器使用', '数据转换操作', '数据模型优化']
      },
      {
        name: 'DAX 公式语言',
        lessons: ['DAX 基础语法', '计算列与度量值', '时间智能函数', '筛选上下文', 'DAX 实战练习']
      },
      {
        name: '可视化设计',
        lessons: ['图表类型选择', '颜色与样式设计', '交互式筛选器', '书签与按钮', '仪表板布局']
      },
      {
        name: '发布与共享',
        lessons: ['Power BI Service 使用', '报表发布流程', '工作区管理', '权限设置', '移动端适配']
      }
    ],
    audience: [
      '需要使用 BI 工具的商务人士',
      '希望提升报表制作能力的数据分析师',
      '商务数据分析专业的学生',
      '需要制作商业报表的管理人员'
    ]
  },
  '数据可视化': {
    name: '数据可视化设计与实现',
    subtitle: '用图表讲好数据故事',
    icon: 'TrendCharts',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="g4" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23fa709a"/><stop offset="100%25" style="stop-color:%23fee140"/></linearGradient></defs><rect width="800" height="300" fill="url(%23g4)"/><text x="400" y="140" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">数据可视化设计与实现</text></svg>',
    duration: '30 课时',
    level: '初级 - 中级',
    modules: 5,
    description: '数据可视化是将复杂数据转化为直观图表的艺术。本课程涵盖可视化设计原则、图表选择策略以及使用 ECharts 等工具实现交互式可视化。您将学习如何通过视觉元素有效地传达数据洞察。',
    objectives: [
      '理解数据可视化的核心设计原则',
      '能够根据数据类型选择合适的图表',
      '掌握 ECharts 的使用方法',
      '设计美观且易于理解的数据图表',
      '能够制作交互式数据可视化作品'
    ],
    modulesList: [
      {
        name: '可视化基础理论',
        lessons: ['可视化发展历史', '视觉感知原理', '设计原则与规范', '图表类型详解', '数据故事讲述']
      },
      {
        name: '图表设计与选择',
        lessons: ['比较类图表', '分布类图表', '关系类图表', '构成类图表', '地理空间图表']
      },
      {
        name: 'ECharts 实战入门',
        lessons: ['ECharts 简介与安装', '基础图表配置', '坐标系与轴线', '数据系列设置', '交互功能实现']
      },
      {
        name: '高级可视化技巧',
        lessons: ['自定义主题配置', '动画效果设计', '响应式布局', '多图表联动', '大屏可视化']
      },
      {
        name: '项目实战',
        lessons: ['电商数据可视化', '金融数据可视化', '社交媒体分析', '综合项目实战', '作品展示与评审']
      }
    ],
    audience: [
      '希望提升可视化能力的数据分析师',
      '前端开发人员',
      '商务数据分析专业的学生',
      '需要制作数据报告的职场人士'
    ]
  },
  '商业分析': {
    name: '商业数据分析方法论',
    subtitle: '用数据驱动业务决策',
    icon: 'Document',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="g5" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%23a8edea"/><stop offset="100%25" style="stop-color:%23fed6e3"/></linearGradient></defs><rect width="800" height="300" fill="url(%23g5)"/><text x="400" y="140" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">商业数据分析方法论</text></svg>',
    duration: '35 课时',
    level: '中级',
    modules: 6,
    description: '商业分析是连接数据与业务决策的桥梁。本课程系统介绍商业分析的核心方法论，包括业务指标体系搭建、数据分析框架、以及将分析结果转化为可执行建议的能力。通过真实商业案例，您将掌握数据驱动决策的完整流程。',
    objectives: [
      '掌握商业分析的核心思维框架',
      '能够搭建业务指标体系',
      '熟练使用常见分析方法论',
      '能够将分析结果转化为业务建议',
      '能够独立完成商业分析项目'
    ],
    modulesList: [
      {
        name: '商业分析基础',
        lessons: ['商业分析概述', '数据思维培养', '业务理解方法', '问题定义技巧', '分析流程设计']
      },
      {
        name: '指标体系搭建',
        lessons: ['指标分类与层级', 'OSM 模型应用', 'UJM 用户旅程', '指标字典建立', '指标监控体系']
      },
      {
        name: '分析方法论',
        lessons: ['对比分析方法', '细分分析方法', '漏斗分析方法', '归因分析方法', ' cohort 分析']
      },
      {
        name: '业务场景分析',
        lessons: ['电商业务分析', '用户增长分析', '产品运营分析', '市场营销分析', '财务数据分析']
      },
      {
        name: '数据驱动决策',
        lessons: ['A/B 测试设计', '假设检验方法', '实验结果解读', '决策框架应用', '风险与收益评估']
      },
      {
        name: '综合实战项目',
        lessons: ['项目需求分析', '数据收集与处理', '分析模型构建', '报告撰写技巧', '项目汇报演示']
      }
    ],
    audience: [
      '希望提升商业思维的数据分析师',
      '业务运营人员',
      '商务数据分析专业的学生',
      '希望转行商业分析的职场人士'
    ]
  },
  '用户画像': {
    name: '用户画像构建与应用',
    subtitle: '深入理解目标用户群体',
    icon: 'Histogram',
    coverImage: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300"><defs><linearGradient id="gc6" x1="0%25" y1="0%25" x2="100%25" y2="100%25"><stop offset="0%25" style="stop-color:%234facfe"/><stop offset="100%25" style="stop-color:%2300f2fe"/></linearGradient></defs><rect width="800" height="300" fill="url(%23gc6)"/><text x="400" y="160" font-family="sans-serif" font-size="48" fill="white" text-anchor="middle" font-weight="bold">用户画像构建与应用</text></svg>',
    duration: '30 课时',
    level: '中级',
    modules: 5,
    description: '用户画像是精准营销和个性化服务的基础。本课程教授如何基于用户行为数据构建多维度的用户画像体系，包括用户分群、标签体系设计、以及画像在业务场景中的应用。通过实战项目，您将掌握从数据采集到画像应用的全流程。',
    objectives: [
      '理解用户画像的核心概念和价值',
      '能够设计科学的用户标签体系',
      '掌握用户分群和聚类分析方法',
      '熟练使用工具构建用户画像',
      '能够将用户画像应用于业务场景'
    ],
    modulesList: [
      {
        name: '用户画像基础',
        lessons: ['用户画像概念', '画像构建流程', '数据采集方法', '数据类型分析', '隐私与合规']
      },
      {
        name: '标签体系设计',
        lessons: ['标签分类体系', '事实标签设计', '模型标签设计', '预测标签设计', '标签管理系统']
      },
      {
        name: '用户分群方法',
        lessons: ['规则分群方法', '聚类分析基础', 'K-Means 算法', '分群效果评估', '分群结果解读']
      },
      {
        name: '画像构建工具',
        lessons: ['SQL 实现用户分群', 'Python 数据分析', '可视化工具应用', '画像平台使用', '自动化画像更新']
      },
      {
        name: '业务应用实战',
        lessons: ['精准营销应用', '个性化推荐', '用户生命周期管理', '流失预警模型', '综合项目实战']
      }
    ],
    audience: [
      '用户运营和营销人员',
      '数据分析师',
      '商务数据分析专业的学生',
      '产品经理'
    ]
  }
}

// 加载课程数据
onMounted(() => {
  const courseName = route.params.name
  if (courseName && coursesData[courseName]) {
    course.value = coursesData[courseName]
  } else {
    ElMessage.error('课程不存在')
    router.push('/')
  }
  loading.value = false
})

// 返回首页
const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.course-detail-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.course-header {
  background: linear-gradient(135deg, rgba(15, 15, 35, 0.95) 0%, rgba(26, 26, 46, 0.95) 100%);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  margin-bottom: 30px;
  box-shadow: 0 0 30px rgba(79, 172, 254, 0.1);
  position: relative;
  overflow: hidden;
}

.course-cover {
  position: relative;
  z-index: 1;
  margin-bottom: 25px;
  border-radius: 12px;
  overflow: hidden;
}

.course-cover img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.3);
}

.course-header::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(79, 172, 254, 0.1) 0%, transparent 70%);
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

.course-icon {
  position: relative;
  z-index: 1;
  margin-bottom: 20px;
}

.course-icon .el-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.course-title {
  position: relative;
  z-index: 1;
  font-size: 36px;
  font-weight: bold;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 10px;
}

.course-subtitle {
  position: relative;
  z-index: 1;
  font-size: 18px;
  color: #e0e0e0;
  font-weight: 500;
  margin-bottom: 20px;
}

.course-meta {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.course-section {
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.course-section:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.1);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  color: #ffffff;
  margin-bottom: 20px;
  text-shadow: 0 0 10px rgba(79, 172, 254, 0.3);
}

.section-title .el-icon {
  color: #4facfe;
}

.section-content {
  color: #ffffff;
}

.description {
  font-size: 16px;
  line-height: 1.8;
  color: #e0e0e0;
}

.objectives-list {
  list-style: none;
  padding: 0;
}

.objectives-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
  color: #ffffff;
  font-weight: 500;
}

.objectives-list li:last-child {
  border-bottom: none;
}

.check-icon {
  color: #4facfe;
  font-size: 18px;
}

.module-collapse {
  background: transparent;
  border: none;
}

:deep(.module-collapse .el-collapse-item) {
  background: rgba(15, 15, 35, 0.5);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 8px;
  margin-bottom: 10px;
}

:deep(.module-collapse .el-collapse-item__header) {
  background: rgba(79, 172, 254, 0.1);
  color: #ffffff;
  border-radius: 8px;
}

:deep(.module-collapse .el-collapse-item__content) {
  background: rgba(15, 15, 35, 0.8);
  padding: 15px;
  color: #ffffff;
}

.module-title {
  display: flex;
  gap: 15px;
  align-items: center;
}

.module-number {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
}

.module-name {
  color: #ffffff;
}

.lesson-list {
  list-style: none;
  padding: 0;
}

.lesson-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  color: #ffffff;
  font-weight: 500;
}

.lesson-icon {
  color: #4facfe;
  font-size: 14px;
}

.audience-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.audience-card {
  background: rgba(15, 15, 35, 0.5);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.audience-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.1);
  transform: translateY(-3px);
}

.audience-icon {
  font-size: 32px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 10px;
}

.audience-card p {
  color: #e0e0e0;
  font-size: 14px;
}

.back-button-container {
  text-align: center;
  margin-top: 30px;
  margin-bottom: 40px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .course-header {
    padding: 30px 20px;
  }

  .course-title {
    font-size: 28px;
  }

  .course-subtitle {
    font-size: 16px;
  }

  .course-section {
    padding: 20px;
  }

  .section-title {
    font-size: 20px;
  }

  .audience-grid {
    grid-template-columns: 1fr;
  }
}
</style>
