<template>
  <MainLayout>
    <div class="skills-container">
      <h2 class="section-title">专业技能体系</h2>
      
      <!-- 技能雷达图 -->
      <el-card class="skill-card">
        <template #header>
          <div class="card-header">
            <el-icon><Star /></el-icon>
            <span>技能雷达图</span>
          </div>
        </template>
        <div id="skills-radar" class="chart-container"></div>
      </el-card>

      <!-- 技能熟练度热力图 -->
      <el-card class="skill-card">
        <template #header>
          <div class="card-header">
            <el-icon><PieChart /></el-icon>
            <span>技能熟练度热力图</span>
          </div>
        </template>
        <div id="skills-heatmap" class="chart-container"></div>
      </el-card>

      <!-- 技能掌握时长柱状图 -->
      <el-card class="skill-card">
        <template #header>
          <div class="card-header">
            <el-icon><TrendCharts /></el-icon>
            <span>技能掌握时长</span>
          </div>
        </template>
        <div id="skills-duration" class="chart-container"></div>
      </el-card>

      <!-- 技能分类展示 -->
      <div class="skills-categories">
        <el-card class="category-card">
          <template #header>
            <div class="card-header">
              <el-icon><DataAnalysis /></el-icon>
              <span>数据分析核心能力</span>
            </div>
          </template>
          <ul class="skill-list">
            <li>数据清洗与预处理</li>
            <li>数据建模与预测</li>
            <li>数据可视化</li>
            <li>商业分析与洞察</li>
            <li>报告撰写与呈现</li>
          </ul>
        </el-card>

        <el-card class="category-card">
          <template #header>
            <div class="card-header">
              <el-icon><Tools /></el-icon>
              <span>数据工具栈</span>
            </div>
          </template>
          <ul class="skill-list">
            <li>Python (Pandas, NumPy, Matplotlib)</li>
            <li>SQL 数据查询与建模</li>
            <li>Power BI / Tableau 可视化</li>
            <li>Excel 高级分析</li>
            <li>SPSS 统计分析</li>
          </ul>
        </el-card>

        <el-card class="category-card">
          <template #header>
            <div class="card-header">
              <el-icon><Briefcase /></el-icon>
              <span>业务理解能力</span>
            </div>
          </template>
          <ul class="skill-list">
            <li>用户画像构建</li>
            <li>销售预测</li>
            <li>电商数据分析</li>
            <li>市场调研与分析</li>
            <li>A/B 测试基础</li>
          </ul>
        </el-card>

        <el-card class="category-card">
          <template #header>
            <div class="card-header">
              <el-icon><Cpu /></el-icon>
              <span>开发基础能力</span>
            </div>
          </template>
          <ul class="skill-list">
            <li>HTML/CSS/JavaScript</li>
            <li>Vue3 前端框架</li>
            <li>Node.js 后端开发</li>
            <li>数据库设计</li>
            <li>API 接口开发</li>
          </ul>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import * as echarts from 'echarts'
import { Star, PieChart, TrendCharts, DataAnalysis, Tools, Briefcase, Cpu } from '@element-plus/icons-vue'

// 初始化图表
onMounted(() => {
  nextTick(() => {
    initSkillsRadar()
    initSkillsHeatmap()
    initSkillsDuration()
  })
})

// 初始化技能雷达图
const initSkillsRadar = () => {
  const chart = echarts.init(document.getElementById('skills-radar'))
  const option = {
    radar: {
      indicator: [
        { name: 'Python数据分析', max: 100 },
        { name: 'SQL查询', max: 100 },
        { name: '数据可视化', max: 100 },
        { name: '商业分析', max: 100 },
        { name: 'Excel分析', max: 100 },
        { name: '前端开发', max: 100 },
        { name: '后端开发', max: 100 }
      ]
    },
    series: [{
      name: '技能水平',
      type: 'radar',
      data: [{
        value: [90, 85, 95, 88, 92, 75, 70],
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

// 初始化技能熟练度热力图
const initSkillsHeatmap = () => {
  const chart = echarts.init(document.getElementById('skills-heatmap'))
  const option = {
    tooltip: {
      position: 'top'
    },
    grid: {
      height: '60%',
      top: '10%'
    },
    xAxis: {
      type: 'category',
      data: ['基础', '进阶', '高级'],
      splitArea: {
        show: true
      }
    },
    yAxis: {
      type: 'category',
      data: ['Python', 'SQL', 'Excel', 'Power BI', 'Tableau', '前端', '后端'],
      splitArea: {
        show: true
      }
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '5%'
    },
    series: [{
      name: '熟练度',
      type: 'heatmap',
      data: [
        [0, 0, 100], [1, 0, 90], [2, 0, 80],
        [0, 1, 100], [1, 1, 85], [2, 1, 70],
        [0, 2, 100], [1, 2, 95], [2, 2, 85],
        [0, 3, 95], [1, 3, 80], [2, 3, 65],
        [0, 4, 85], [1, 4, 70], [2, 4, 55],
        [0, 5, 80], [1, 5, 75], [2, 5, 60],
        [0, 6, 75], [1, 6, 70], [2, 6, 50]
      ],
      label: {
        show: true
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化技能掌握时长柱状图
const initSkillsDuration = () => {
  const chart = echarts.init(document.getElementById('skills-duration'))
  const option = {
    xAxis: {
      type: 'category',
      data: ['Python', 'SQL', 'Excel', 'Power BI', 'Tableau', '前端', '后端']
    },
    yAxis: {
      type: 'value',
      name: '学习时长（月）'
    },
    series: [{
      data: [24, 20, 36, 18, 12, 16, 14],
      type: 'bar',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#409EFF' },
          { offset: 1, color: '#667eea' }
        ])
      }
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
.skills-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-title {
  text-align: center;
  margin-bottom: 20px;
  font-size: 32px;
  color: #333;
}

.skill-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.chart-container {
  height: 400px;
  width: 100%;
}

.skills-categories {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.category-card {
  height: 200px;
}

.skill-list {
  list-style: none;
  padding: 0;
  margin: 0;
  color: #333;
}

.skill-list li {
  margin: 8px 0;
  padding-left: 20px;
  position: relative;
  color: #333;
}

.skill-list li::before {
  content: '•';
  color: #333;
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .section-title {
    font-size: 28px;
  }
  
  .chart-container {
    height: 300px;
  }
  
  .skills-categories {
    grid-template-columns: 1fr;
  }
  
  .category-card {
    height: auto;
  }
}
</style>