<template>
  <MainLayout>
    <div class="dashboard-container">
      <h2 class="section-title">数据可视化看板</h2>
      
      <!-- 筛选器 -->
      <div class="dashboard-filter">
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          @change="handleDateChange"
        />
        <el-select v-model="category" placeholder="选择品类" @change="handleCategoryChange">
          <el-option label="全部" value="all" />
          <el-option label="电子产品" value="electronics" />
          <el-option label="服装" value="clothing" />
          <el-option label="家居用品" value="home" />
          <el-option label="食品" value="food" />
        </el-select>
        <el-select v-model="region" placeholder="选择地区" @change="handleRegionChange">
          <el-option label="全部" value="all" />
          <el-option label="华东" value="east" />
          <el-option label="华北" value="north" />
          <el-option label="华南" value="south" />
          <el-option label="西部" value="west" />
        </el-select>
      </div>

      <!-- 数据概览卡片 -->
      <div class="overview-cards">
        <el-card class="overview-card">
          <div class="card-content">
            <div class="card-title">总销售额</div>
            <div class="card-value">{{ overview.totalSales }}</div>
            <div class="card-change" :class="{ positive: overview.salesChange > 0, negative: overview.salesChange < 0 }">
              {{ overview.salesChange > 0 ? '+' : '' }}{{ overview.salesChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-content">
            <div class="card-title">订单量</div>
            <div class="card-value">{{ overview.orderCount }}</div>
            <div class="card-change" :class="{ positive: overview.orderChange > 0, negative: overview.orderChange < 0 }">
              {{ overview.orderChange > 0 ? '+' : '' }}{{ overview.orderChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-content">
            <div class="card-title">客单价</div>
            <div class="card-value">{{ overview.avgOrderValue }}</div>
            <div class="card-change" :class="{ positive: overview.avgOrderValueChange > 0, negative: overview.avgOrderValueChange < 0 }">
              {{ overview.avgOrderValueChange > 0 ? '+' : '' }}{{ overview.avgOrderValueChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-content">
            <div class="card-title">复购率</div>
            <div class="card-value">{{ overview.repurchaseRate }}%</div>
            <div class="card-change" :class="{ positive: overview.repurchaseRateChange > 0, negative: overview.repurchaseRateChange < 0 }">
              {{ overview.repurchaseRateChange > 0 ? '+' : '' }}{{ overview.repurchaseRateChange }}%
            </div>
          </div>
        </el-card>
      </div>

      <!-- 图表区域 -->
      <div class="charts-grid">
        <!-- 销售趋势图 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <el-icon><TrendCharts /></el-icon>
              <span>销售趋势</span>
            </div>
          </template>
          <div id="sales-trend" class="chart-container"></div>
        </el-card>

        <!-- 品类占比图 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <el-icon><PieChart /></el-icon>
              <span>品类占比</span>
            </div>
          </template>
          <div id="category-distribution" class="chart-container"></div>
        </el-card>

        <!-- 区域分布图 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <el-icon><Position /></el-icon>
              <span>区域分布</span>
            </div>
          </template>
          <div id="region-distribution" class="chart-container"></div>
        </el-card>

        <!-- 用户复购分析 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <el-icon><UserFilled /></el-icon>
              <span>用户复购分析</span>
            </div>
          </template>
          <div id="repurchase-analysis" class="chart-container"></div>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import * as echarts from 'echarts'
import { TrendCharts, PieChart, Position, UserFilled } from '@element-plus/icons-vue'

// 筛选器数据
const dateRange = ref(['2024-01-01', '2024-12-31'])
const category = ref('all')
const region = ref('all')

// 数据概览
const overview = ref({
  totalSales: '¥1,234,567',
  salesChange: 15.2,
  orderCount: 12345,
  orderChange: 8.7,
  avgOrderValue: '¥99.99',
  avgOrderValueChange: 5.3,
  repurchaseRate: 32.5,
  repurchaseRateChange: 2.1
})

// 初始化图表
onMounted(() => {
  nextTick(() => {
    initSalesTrend()
    initCategoryDistribution()
    initRegionDistribution()
    initRepurchaseAnalysis()
  })
})

// 处理日期变化
const handleDateChange = (val) => {
  console.log('Date range changed:', val)
  // 实际项目中应该根据日期范围更新数据
}

// 处理品类变化
const handleCategoryChange = (val) => {
  console.log('Category changed:', val)
  // 实际项目中应该根据品类更新数据
}

// 处理地区变化
const handleRegionChange = (val) => {
  console.log('Region changed:', val)
  // 实际项目中应该根据地区更新数据
}

// 初始化销售趋势图
const initSalesTrend = () => {
  const chart = echarts.init(document.getElementById('sales-trend'))
  const option = {
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
      type: 'value',
      name: '销售额（万元）'
    },
    series: [{
      data: [120, 132, 101, 134, 90, 230, 210, 250, 220, 300, 320, 350],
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

// 初始化品类占比图
const initCategoryDistribution = () => {
  const chart = echarts.init(document.getElementById('category-distribution'))
  const option = {
    series: [{
      name: '品类占比',
      type: 'pie',
      radius: '70%',
      data: [
        { value: 35, name: '电子产品' },
        { value: 25, name: '服装' },
        { value: 20, name: '家居用品' },
        { value: 15, name: '食品' },
        { value: 5, name: '其他' }
      ]
    }]
  }
  chart.setOption(option)
  
  // 响应式
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化区域分布图
const initRegionDistribution = () => {
  const chart = echarts.init(document.getElementById('region-distribution'))
  const option = {
    xAxis: {
      type: 'category',
      data: ['华东', '华北', '华南', '西部']
    },
    yAxis: {
      type: 'value',
      name: '销售额（万元）'
    },
    series: [{
      data: [450, 300, 350, 134],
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

// 初始化用户复购分析图
const initRepurchaseAnalysis = () => {
  const chart = echarts.init(document.getElementById('repurchase-analysis'))
  const option = {
    xAxis: {
      type: 'category',
      data: ['1次', '2-3次', '4-5次', '6次以上']
    },
    yAxis: {
      type: 'value',
      name: '用户占比（%）'
    },
    series: [{
      data: [65, 20, 10, 5],
      type: 'bar',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#67C23A' },
          { offset: 1, color: '#85CE61' }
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
.dashboard-container {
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

.dashboard-filter {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.overview-card {
  height: 120px;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 5px;
}

.card-change {
  font-size: 12px;
}

.positive {
  color: #67C23A;
}

.negative {
  color: #F56C6C;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

.chart-card {
  height: 400px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: bold;
}

.chart-container {
  height: 340px;
  width: 100%;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .section-title {
    font-size: 28px;
  }
  
  .dashboard-filter {
    flex-direction: column;
  }
  
  .overview-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .chart-card {
    height: 300px;
  }
  
  .chart-container {
    height: 240px;
  }
}
</style>