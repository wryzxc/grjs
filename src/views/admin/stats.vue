<template>
  <div class="stats-container">
    <el-card class="stats-card">
      <template #header>
        <div class="card-header">
          <el-icon><DataAnalysis /></el-icon>
          <span>网站统计</span>
          <el-button type="primary" size="small" @click="fetchStats" style="margin-left: auto;">
            <el-icon><Refresh /></el-icon> 刷新
          </el-button>
        </div>
      </template>
      <div class="stats-overview" v-loading="loading">
        <div class="stats-item">
          <div class="stats-value">{{ stats.totalVisits }}</div>
          <div class="stats-label">总访问量</div>
        </div>
        <div class="stats-item">
          <div class="stats-value">{{ stats.pageViews }}</div>
          <div class="stats-label">页面浏览量</div>
        </div>
        <div class="stats-item">
          <div class="stats-value">{{ stats.uniqueVisitors }}</div>
          <div class="stats-label">独立访客</div>
        </div>
        <div class="stats-item">
          <div class="stats-value">{{ stats.averageDuration }}</div>
          <div class="stats-label">平均停留时间</div>
        </div>
      </div>
      <div class="stats-charts">
        <div class="chart-item">
          <h3>访问趋势</h3>
          <div id="visit-trend" class="chart-container"></div>
        </div>
        <div class="chart-item">
          <h3>页面访问分布</h3>
          <div id="page-distribution" class="chart-container"></div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { DataAnalysis, Refresh } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { get } from '@/api/request.js'

// 加载状态
const loading = ref(false)

// 统计数据
const stats = ref({
  totalVisits: 0,
  pageViews: 0,
  uniqueVisitors: 0,
  averageDuration: '2:30'
})

// 访问趋势数据
const visitTrendData = ref([])

// 获取统计数据
const fetchStats = async () => {
  loading.value = true
  try {
    // 获取总访问量
    const totalRes = await get('/visit/total')
    stats.value.totalVisits = totalRes.count
    
    // 获取访问统计
    const statsRes = await get('/visit/stats')
    visitTrendData.value = statsRes
    
    // 计算页面浏览量（模拟数据）
    stats.value.pageViews = statsRes.reduce((sum, item) => sum + item.visits, 0)
    
    // 计算独立访客（模拟数据）
    stats.value.uniqueVisitors = Math.floor(stats.value.totalVisits * 0.7)
    
    // 重新初始化图表
    nextTick(() => {
      initVisitTrend()
      initPageDistribution()
    })
  } catch (error) {
    ElMessage.error(error.message || '获取统计数据失败')
  } finally {
    loading.value = false
  }
}

// 初始化图表
onMounted(() => {
  fetchStats()
})

// 初始化访问趋势图
const initVisitTrend = () => {
  const chartDom = document.getElementById('visit-trend')
  if (!chartDom) return
  
  const chart = echarts.init(chartDom)
  
  // 使用API返回的数据，如果没有则使用默认数据
  const dates = visitTrendData.value.map(item => item.date) || ['1月', '2月', '3月', '4月', '5月', '6月']
  const values = visitTrendData.value.map(item => item.visits) || [1200, 1320, 1010, 1340, 900, 2300]
  
  const option = {
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value',
      name: '访问量'
    },
    series: [{
      data: values,
      type: 'line',
      smooth: true,
      itemStyle: {
        color: '#409EFF'
      }
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化页面访问分布图
const initPageDistribution = () => {
  const chartDom = document.getElementById('page-distribution')
  if (!chartDom) return
  
  const chart = echarts.init(chartDom)
  const option = {
    series: [{
      name: '页面访问分布',
      type: 'pie',
      radius: '70%',
      data: [
        { value: 35, name: '首页' },
        { value: 25, name: '项目作品集' },
        { value: 15, name: '专业技能' },
        { value: 10, name: '关于我' },
        { value: 10, name: '数据可视化看板' },
        { value: 5, name: '留言与联系' }
      ]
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
.stats-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stats-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: bold;
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stats-item {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.stats-value {
  font-size: 24px;
  font-weight: bold;
  color: #409EFF;
  margin-bottom: 10px;
}

.stats-label {
  font-size: 14px;
  color: #666;
}

.stats-charts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

.chart-item {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.chart-item h3 {
  margin: 0 0 20px 0;
  font-size: 16px;
  text-align: center;
}

.chart-container {
  height: 300px;
  width: 100%;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stats-charts {
    grid-template-columns: 1fr;
  }
  
  .chart-container {
    height: 250px;
  }
}
</style>
