<template>
  <MainLayout>
    <!-- Hero区 -->
    <div class="hero-section">
      <div class="hero-content">
        <h1>你好，我是 <span class="highlight">{{ userInfo.name || '张三' }}</span></h1>
        <h2>{{ userInfo.school || '广东科学技术职业学院' }} 商学院 {{ userInfo.major || '商务数据分析与应用' }}专业</h2>
        <p class="slogan">专注于商业数据分析，用数据驱动业务决策</p>
        <div class="hero-buttons">
          <el-button type="primary" size="large" @click="downloadResume">下载简历</el-button>
          <el-button type="success" size="large" @click="goToProjects">查看作品集</el-button>
        </div>
      </div>
    </div>

    <!-- 核心能力概览 -->
    <div class="skills-overview">
      <h2 class="section-title">核心能力概览</h2>
      <div class="skills-cards">
        <el-card class="skill-card">
          <template #header>
            <div class="card-header">
              <el-icon><DataAnalysis /></el-icon>
              <span>数据分析能力</span>
            </div>
          </template>
          <div id="analysis-chart" class="chart-container"></div>
        </el-card>
        <el-card class="skill-card">
          <template #header>
            <div class="card-header">
              <el-icon><PieChart /></el-icon>
              <span>工具掌握程度</span>
            </div>
          </template>
          <div id="tools-chart" class="chart-container"></div>
        </el-card>
        <el-card class="skill-card">
          <template #header>
            <div class="card-header">
              <el-icon><TrendCharts /></el-icon>
              <span>项目经验分布</span>
            </div>
          </template>
          <div id="projects-chart" class="chart-container"></div>
        </el-card>
      </div>
    </div>

    <!-- 个人优势 -->
    <div class="advantages-section">
      <h2 class="section-title">个人优势</h2>
      <div class="advantages-grid">
        <el-card class="advantage-card">
          <el-icon class="advantage-icon"><Lightning /></el-icon>
          <h3>商业洞察</h3>
          <p>具备敏锐的商业洞察力，能够从数据中发现业务机会和问题</p>
        </el-card>
        <el-card class="advantage-card">
          <el-icon class="advantage-icon"><MagicStick /></el-icon>
          <h3>数据建模</h3>
          <p>熟练掌握数据建模技术，能够构建有效的预测模型</p>
        </el-card>
        <el-card class="advantage-card">
          <el-icon class="advantage-icon"><Check /></el-icon>
          <h3>业务落地</h3>
          <p>注重将数据分析结果转化为实际业务行动，推动业务增长</p>
        </el-card>
        <el-card class="advantage-card">
          <el-icon class="advantage-icon"><Cpu /></el-icon>
          <h3>全栈基础</h3>
          <p>具备前端和后端开发基础，能够独立完成数据分析项目的全流程</p>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import * as echarts from 'echarts'
import { DataAnalysis, PieChart, TrendCharts, Lightning, MagicStick, Check, Cpu } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { get } from '@/api/request.js'

const router = useRouter()

// 用户信息
const userInfo = ref({
  name: '',
  major: '',
  school: ''
})

// 获取用户信息
const fetchUserInfo = async () => {
  try {
    const res = await get('/user-info')
    userInfo.value = res
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

// 下载简历
const downloadResume = () => {
  // 实际项目中应该提供真实的简历文件
  ElMessage.info('简历下载功能')
}

// 跳转到项目作品集
const goToProjects = () => {
  router.push('/projects')
}

// 初始化图表
onMounted(() => {
  fetchUserInfo()
  nextTick(() => {
    initAnalysisChart()
    initToolsChart()
    initProjectsChart()
  })
})

// 初始化数据分析能力图表
const initAnalysisChart = () => {
  const chartDom = document.getElementById('analysis-chart')
  if (!chartDom) return
  
  const chart = echarts.init(chartDom)
  const option = {
    radar: {
      indicator: [
        { name: '数据清洗', max: 100 },
        { name: '数据建模', max: 100 },
        { name: '数据可视化', max: 100 },
        { name: '商业分析', max: 100 },
        { name: '报告撰写', max: 100 }
      ]
    },
    series: [{
      name: '数据分析能力',
      type: 'radar',
      data: [{
        value: [90, 85, 95, 88, 92],
        name: '能力评分'
      }]
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化工具掌握程度图表
const initToolsChart = () => {
  const chartDom = document.getElementById('tools-chart')
  if (!chartDom) return
  
  const chart = echarts.init(chartDom)
  const option = {
    series: [{
      name: '工具掌握程度',
      type: 'pie',
      radius: '70%',
      data: [
        { value: 90, name: 'Python' },
        { value: 85, name: 'SQL' },
        { value: 80, name: 'Power BI' },
        { value: 95, name: 'Excel' },
        { value: 75, name: 'Tableau' }
      ]
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化项目经验分布图表
const initProjectsChart = () => {
  const chartDom = document.getElementById('projects-chart')
  if (!chartDom) return
  
  const chart = echarts.init(chartDom)
  const option = {
    xAxis: {
      type: 'category',
      data: ['电商分析', '用户运营', '市场调研', '业务复盘']
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      data: [3, 2, 1, 2],
      type: 'bar'
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #409EFF 0%, #667eea 100%);
  color: white;
  padding: 100px 0;
  text-align: center;
  margin: -20px -20px 40px -20px;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-content h1 {
  font-size: 48px;
  margin-bottom: 20px;
}

.hero-content h2 {
  font-size: 24px;
  margin-bottom: 30px;
  font-weight: normal;
}

.slogan {
  font-size: 18px;
  margin-bottom: 40px;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.highlight {
  color: #ffd700;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
  font-size: 32px;
  color: #333;
}

.skills-overview {
  margin-bottom: 60px;
}

.skills-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.skill-card {
  height: 300px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chart-container {
  height: 220px;
  width: 100%;
}

.advantages-section {
  margin-bottom: 60px;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.advantage-card {
  text-align: center;
  padding: 30px 20px;
}

.advantage-icon {
  font-size: 48px;
  color: #409EFF;
  margin-bottom: 20px;
}

.advantage-card h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

.advantage-card p {
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content h2 {
    font-size: 20px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .section-title {
    font-size: 28px;
  }
}
</style>
