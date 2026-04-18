<template>
  <MainLayout>
    <!-- Hero区 - 个人介绍 -->
    <div class="hero-section">
      <div class="hero-content">
        <!-- 头像 -->
        <div class="avatar-container">
          <el-avatar
            :size="120"
            src="/tx.jpg"
            class="avatar"
          />
        </div>
        <!-- 姓名 -->
        <h1>{{ userInfo.name }}</h1>
        <!-- 学校和专业 -->
        <h2>{{ userInfo.school }} {{ userInfo.major }}</h2>
        <!-- 技能标签 -->
        <div class="skill-tags">
          <el-tag
            v-for="skill in userInfo.skills"
            :key="skill"
            class="skill-tag"
            effect="dark"
            type="primary"
            @click="goToCourse(skill)"
          >
            {{ skill }}
          </el-tag>
        </div>
        <!-- 个人简介 -->
        <p class="bio">{{ userInfo.bio }}</p>
        <!-- 按钮 -->
        <div class="hero-buttons">
          <el-button type="primary" size="large" @click="downloadResume">
            <el-icon><Download /></el-icon>
            下载简历
          </el-button>
          <el-button type="success" size="large" @click="goToProjects">
            <el-icon><View /></el-icon>
            查看作品集
          </el-button>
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
import { DataAnalysis, PieChart, TrendCharts, Lightning, MagicStick, Check, Cpu, Download, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()

// 静态用户信息数据
const userInfo = ref({
  name: '张三',
  school: '广东科学技术职业学院',
  major: '商务数据分析与应用',
  skills: ['Python', 'SQL', 'Power BI', '数据可视化', '商业分析', '用户画像'],
  bio: '专注于商业数据分析，用数据驱动业务决策。具备扎实的数据分析能力和全栈开发基础，能够从数据中提取有价值的洞察并转化为业务行动。'
})

// 下载简历
const downloadResume = () => {
  ElMessage.success('简历下载功能开发中')
}

// 跳转到项目作品集
const goToProjects = () => {
  router.push('/projects')
}

// 跳转到课程详情页
const goToCourse = (skill) => {
  router.push(`/course/${skill}`)
}

// 初始化图表
onMounted(() => {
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
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(15, 15, 35, 0.9)',
      borderColor: 'rgba(79, 172, 254, 0.5)',
      textStyle: { color: '#ffffff' }
    },
    radar: {
      indicator: [
        { name: '数据清洗', max: 100 },
        { name: '数据建模', max: 100 },
        { name: '数据可视化', max: 100 },
        { name: '商业分析', max: 100 },
        { name: '报告撰写', max: 100 }
      ],
      axisName: {
        color: '#e0e0e0',
        fontSize: 12
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(79, 172, 254, 0.05)', 'rgba(79, 172, 254, 0.1)']
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(79, 172, 254, 0.3)'
        }
      }
    },
    series: [{
      name: '数据分析能力',
      type: 'radar',
      data: [{
        value: [90, 85, 95, 88, 92],
        name: '能力评分',
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(79, 172, 254, 0.4)' },
            { offset: 1, color: 'rgba(0, 242, 254, 0.1)' }
          ])
        },
        lineStyle: {
          color: '#4facfe',
          width: 2
        },
        itemStyle: {
          color: '#4facfe'
        }
      }]
    }]
  }
  chart.setOption(option)
  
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
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(15, 15, 35, 0.9)',
      borderColor: 'rgba(79, 172, 254, 0.5)',
      textStyle: { color: '#ffffff' }
    },
    legend: {
      textStyle: { color: '#e0e0e0' }
    },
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
      ],
      label: {
        color: '#ffffff',
        fontSize: 12
      },
      labelLine: {
        lineStyle: { color: 'rgba(79, 172, 254, 0.5)' }
      }
    }]
  }
  chart.setOption(option)
  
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
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(15, 15, 35, 0.9)',
      borderColor: 'rgba(79, 172, 254, 0.5)',
      textStyle: { color: '#ffffff' }
    },
    xAxis: {
      type: 'category',
      data: ['电商分析', '用户运营', '市场调研', '业务复盘'],
      axisLabel: { color: '#e0e0e0' },
      axisLine: {
        lineStyle: { color: 'rgba(79, 172, 254, 0.3)' }
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#e0e0e0' },
      splitLine: {
        lineStyle: { color: 'rgba(79, 172, 254, 0.1)' }
      }
    },
    series: [{
      data: [3, 2, 1, 2],
      type: 'bar',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#4facfe' },
          { offset: 1, color: '#00f2fe' }
        ]),
        borderRadius: [5, 5, 0, 0]
      },
      barWidth: '50%'
    }]
  }
  chart.setOption(option)
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, rgba(15, 15, 35, 0.95) 0%, rgba(26, 26, 46, 0.95) 100%);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 16px;
  color: #ffffff;
  padding: 60px 20px;
  text-align: center;
  margin: -20px -20px 40px -20px;
  box-shadow: 0 0 30px rgba(79, 172, 254, 0.1), inset 0 0 30px rgba(79, 172, 254, 0.05);
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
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

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.avatar-container {
  margin-bottom: 20px;
}

.avatar {
  border: 3px solid rgba(79, 172, 254, 0.5);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.3);
}

.hero-content h1 {
  font-size: 48px;
  margin-bottom: 10px;
  font-weight: bold;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
}

.hero-content h2 {
  font-size: 22px;
  margin-bottom: 20px;
  font-weight: 400;
  color: #b0b0b0;
  letter-spacing: 2px;
}

.skill-tags {
  margin: 20px 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.skill-tag {
  font-size: 14px;
  padding: 8px 16px;
  background: rgba(79, 172, 254, 0.15);
  border: 1px solid rgba(79, 172, 254, 0.3);
  border-radius: 20px;
  color: #4facfe;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.skill-tag:hover {
  background: rgba(79, 172, 254, 0.25);
  border-color: rgba(79, 172, 254, 0.6);
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.3);
  transform: translateY(-2px);
}

.bio {
  font-size: 16px;
  margin: 30px 0;
  color: #e0e0e0;
  line-height: 1.8;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
  font-size: 32px;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(79, 172, 254, 0.5);
  font-weight: 600;
  letter-spacing: 2px;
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
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(79, 172, 254, 0.2);
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
}

.skill-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 25px rgba(79, 172, 254, 0.2);
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-weight: 600;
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
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(79, 172, 254, 0.2);
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
  border-radius: 12px;
}

.advantage-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 25px rgba(79, 172, 254, 0.2);
  transform: translateY(-5px);
}

.advantage-icon {
  font-size: 48px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 20px;
}

.advantage-card h3 {
  margin-bottom: 10px;
  font-size: 18px;
  color: #ffffff;
  font-weight: 600;
}

.advantage-card p {
  color: #b0b0b0;
  line-height: 1.6;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content h2 {
    font-size: 18px;
  }
  
  .bio {
    font-size: 14px;
    padding: 0 20px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .section-title {
    font-size: 28px;
  }
  
  .skill-tags {
    padding: 0 20px;
  }
}
</style>
