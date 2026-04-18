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
          @change="updateDashboard"
          class="tech-input"
        />
        <el-select v-model="category" placeholder="选择品类" @change="updateDashboard" class="tech-input">
          <el-option label="全部" value="all" />
          <el-option label="电子产品" value="electronics" />
          <el-option label="服装" value="clothing" />
          <el-option label="家居用品" value="home" />
          <el-option label="食品" value="food" />
        </el-select>
        <el-select v-model="region" placeholder="选择地区" @change="updateDashboard" class="tech-input">
          <el-option label="全部" value="all" />
          <el-option label="华东" value="east" />
          <el-option label="华北" value="north" />
          <el-option label="华南" value="south" />
          <el-option label="西部" value="west" />
        </el-select>
      </div>

      <!-- 数据概览卡片 -->
      <div class="overview-cards">
        <el-card class="overview-card tech-card">
          <div class="card-content">
            <div class="card-title">总销售额</div>
            <div class="card-value">{{ overview.totalSales }}</div>
            <div class="card-change" :class="{ positive: overview.salesChange > 0, negative: overview.salesChange < 0 }">
              {{ overview.salesChange > 0 ? '+' : '' }}{{ overview.salesChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card tech-card">
          <div class="card-content">
            <div class="card-title">订单量</div>
            <div class="card-value">{{ overview.orderCount }}</div>
            <div class="card-change" :class="{ positive: overview.orderChange > 0, negative: overview.orderChange < 0 }">
              {{ overview.orderChange > 0 ? '+' : '' }}{{ overview.orderChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card tech-card">
          <div class="card-content">
            <div class="card-title">客单价</div>
            <div class="card-value">{{ overview.avgOrderValue }}</div>
            <div class="card-change" :class="{ positive: overview.avgOrderValueChange > 0, negative: overview.avgOrderValueChange < 0 }">
              {{ overview.avgOrderValueChange > 0 ? '+' : '' }}{{ overview.avgOrderValueChange }}%
            </div>
          </div>
        </el-card>
        <el-card class="overview-card tech-card">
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
      <div class="charts-area">
        <!-- 销售趋势图 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>销售趋势</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="sales-trend" class="chart-container"></div>
          </div>
        </el-card>

        <!-- 品类占比图 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>品类占比</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="category-distribution" class="chart-container"></div>
          </div>
        </el-card>

        <!-- 区域分布图 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>区域分布</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="region-distribution" class="chart-container"></div>
          </div>
        </el-card>

        <!-- 用户复购分析 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>用户复购分析</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="repurchase-analysis" class="chart-container"></div>
          </div>
        </el-card>

        <!-- 新增：转化率漏斗图 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>转化率漏斗</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="funnel-chart" class="chart-container"></div>
          </div>
        </el-card>

        <!-- 新增：实时数据监控 -->
        <el-card class="chart-card tech-card">
          <template #header>
            <div class="card-header">
              <span>实时数据监控</span>
            </div>
          </template>
          <div class="chart-wrapper">
            <div id="gauge-chart" class="chart-container"></div>
          </div>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script>
import MainLayout from '@/components/layout/MainLayout.vue'
import * as echarts from 'echarts'

export default {
  name: 'Dashboard',
  components: {
    MainLayout
  },
  data() {
    return {
      dateRange: ['2024-01-01', '2024-12-31'],
      category: 'all',
      region: 'all',
      overview: {
        totalSales: '¥1,234,567',
        salesChange: 15.2,
        orderCount: 12345,
        orderChange: 8.7,
        avgOrderValue: '¥99.99',
        avgOrderValueChange: 5.3,
        repurchaseRate: 32.5,
        repurchaseRateChange: 2.1
      },
      salesTrendChart: null,
      categoryChart: null,
      regionChart: null,
      repurchaseChart: null,
      funnelChart: null,
      gaugeChart: null
    }
  },
  mounted() {
    this.initCharts()
    this.updateDashboard()
  },
  methods: {
    initCharts() {
      console.log('Initializing charts...')
      
      // 销售趋势图
      const salesTrendDom = document.getElementById('sales-trend')
      if (salesTrendDom) {
        this.salesTrendChart = echarts.init(salesTrendDom)
        console.log('Sales trend chart initialized')
      }
      
      // 品类占比图
      const categoryDom = document.getElementById('category-distribution')
      if (categoryDom) {
        this.categoryChart = echarts.init(categoryDom)
        console.log('Category chart initialized')
      }
      
      // 区域分布图
      const regionDom = document.getElementById('region-distribution')
      if (regionDom) {
        this.regionChart = echarts.init(regionDom)
        console.log('Region chart initialized')
      }
      
      // 用户复购分析
      const repurchaseDom = document.getElementById('repurchase-analysis')
      if (repurchaseDom) {
        this.repurchaseChart = echarts.init(repurchaseDom)
        console.log('Repurchase chart initialized')
      }
      
      // 转化率漏斗图
      const funnelDom = document.getElementById('funnel-chart')
      if (funnelDom) {
        this.funnelChart = echarts.init(funnelDom)
        console.log('Funnel chart initialized')
      }
      
      // 实时数据监控
      const gaugeDom = document.getElementById('gauge-chart')
      if (gaugeDom) {
        this.gaugeChart = echarts.init(gaugeDom)
        console.log('Gauge chart initialized')
      }
      
      console.log('Charts initialization completed')
    },
    updateDashboard() {
      // 根据筛选条件生成静态数据
      const data = this.generateStaticData()
      
      // 更新概览数据
      this.overview = {
        totalSales: '¥' + parseFloat(data.totalSales).toLocaleString(),
        salesChange: parseFloat(data.salesChange),
        orderCount: data.orderCount,
        orderChange: parseFloat(data.orderChange),
        avgOrderValue: '¥' + parseFloat(data.avgOrderValue).toFixed(2),
        avgOrderValueChange: parseFloat(data.avgOrderValueChange),
        repurchaseRate: parseFloat(data.repurchaseRate),
        repurchaseRateChange: parseFloat(data.repurchaseRateChange)
      }
      
      // 更新图表
      this.updateCharts(data)
    },
    // 生成静态数据
    generateStaticData() {
      const categoryRatios = {
        all: 1.0,
        '电商数据分析': 0.85,
        '用户运营分析': 0.75,
        '市场调研分析': 0.65,
        '业务复盘分析': 0.70
      }
      
      const regionRatios = {
        all: 1.0,
        east: 0.32,
        north: 0.28,
        south: 0.25,
        west: 0.15
      }
      
      let categoryRatio = categoryRatios[this.category] || 1.0
      let regionRatio = regionRatios[this.region] || 1.0
      
      // 计算日期比例
      let dateRatio = 1.0
      if (this.dateRange && this.dateRange.length === 2) {
        const start = new Date(this.dateRange[0])
        const end = new Date(this.dateRange[1])
        const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
        dateRatio = Math.min(daysDiff / 365, 1.0)
      }
      
      const combinedRatio = categoryRatio * regionRatio * dateRatio
      
      // 基础数据
      const baseTotalSales = 1234567.89
      const baseOrderCount = 12345
      const baseAvgOrderValue = 99.99
      const baseRepurchaseRate = 32.5
      
      // 计算实际数据
      const totalSales = baseTotalSales * combinedRatio
      const orderCount = Math.round(baseOrderCount * combinedRatio)
      const avgOrderValue = baseAvgOrderValue
      const repurchaseRate = baseRepurchaseRate * (0.9 + Math.random() * 0.2)
      
      // 生成趋势数据
      const salesTrend = []
      for (let i = 0; i < 12; i++) {
        salesTrend.push(parseFloat((totalSales / 12 * (0.8 + Math.random() * 0.4)).toFixed(2)))
      }
      
      // 品类分布
      const categoryDistribution = [
        { name: '电子产品', value: parseFloat((totalSales * 0.36).toFixed(2)) },
        { name: '服装', value: parseFloat((totalSales * 0.24).toFixed(2)) },
        { name: '家居', value: parseFloat((totalSales * 0.20).toFixed(2)) },
        { name: '其他', value: parseFloat((totalSales * 0.20).toFixed(2)) }
      ]
      
      // 区域分布
      const regionInfo = {
        east: { name: '华东', ratio: 0.32 },
        north: { name: '华北', ratio: 0.28 },
        south: { name: '华南', ratio: 0.25 },
        west: { name: '西部', ratio: 0.15 }
      }
      
      const regionDistribution = []
      for (const [key, info] of Object.entries(regionInfo)) {
        if (this.region === 'all' || this.region === key) {
          regionDistribution.push({
            name: info.name,
            value: parseFloat((totalSales * info.ratio).toFixed(2))
          })
        }
      }
      
      // 复购分析
      const repurchaseAnalysis = {
        data: [
          { name: '新客', value: parseFloat((orderCount * 0.4).toFixed(0)) },
          { name: '老客', value: parseFloat((orderCount * 0.35).toFixed(0)) },
          { name: '复购客', value: parseFloat((orderCount * 0.25).toFixed(0)) }
        ],
        rate: repurchaseRate
      }
      
      return {
        totalSales: totalSales.toFixed(2),
        salesChange: (12 + Math.random() * 8).toFixed(1),
        orderCount: orderCount,
        orderChange: (5 + Math.random() * 6).toFixed(1),
        avgOrderValue: avgOrderValue.toFixed(2),
        avgOrderValueChange: (3 + Math.random() * 5).toFixed(1),
        repurchaseRate: repurchaseRate.toFixed(1),
        repurchaseRateChange: (1 + Math.random() * 3).toFixed(1),
        salesTrend: salesTrend,
        categoryDistribution: categoryDistribution,
        regionDistribution: regionDistribution,
        repurchaseAnalysis: repurchaseAnalysis
      }
    },
    updateCharts(data) {
      if (!data) {
        console.error('No data to update charts')
        return
      }
      
      console.log('Updating charts with data:', data)
      
      // 根据日期范围生成X轴标签
      const dateLabels = this.generateDateLabels()
      
      this.updateSalesTrendChart(data.salesTrend, dateLabels)
      this.updateCategoryChart(data.categoryDistribution)
      this.updateRegionChart(data.regionDistribution)
      this.updateRepurchaseChart(data.repurchaseAnalysis)
      this.updateFunnelChart()
      this.updateGaugeChart(data)
      
      console.log('Charts updated successfully')
    },
    generateDateLabels() {
      if (!this.dateRange || this.dateRange.length !== 2) {
        return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
      }
      
      const start = new Date(this.dateRange[0])
      const end = new Date(this.dateRange[1])
      const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
      
      // 如果日期范围小于等于31天，显示具体日期
      if (daysDiff <= 31) {
        const labels = []
        const currentDate = new Date(start)
        while (currentDate <= end) {
          labels.push(`${currentDate.getMonth() + 1}/${currentDate.getDate()}`)
          currentDate.setDate(currentDate.getDate() + 1)
        }
        return labels
      }
      
      // 如果日期范围在32-365天之间，显示月份
      if (daysDiff <= 365) {
        const labels = []
        const currentDate = new Date(start)
        while (currentDate <= end) {
          labels.push(`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`)
          currentDate.setMonth(currentDate.getMonth() + 1)
        }
        return labels
      }
      
      // 如果日期范围超过一年，显示年份
      const labels = []
      const currentDate = new Date(start)
      while (currentDate <= end) {
        labels.push(`${currentDate.getFullYear()}`)
        currentDate.setFullYear(currentDate.getFullYear() + 1)
      }
      return labels
    },
    updateSalesTrendChart(trendData, dateLabels) {
      if (!this.salesTrendChart) {
        console.error('Sales trend chart not initialized')
        return
      }
      
      console.log('Updating sales trend chart with data:', trendData, 'labels:', dateLabels)
      
      // 确保数据长度与标签长度一致
      const data = trendData || []
      const labels = dateLabels || []
      
      // 如果数据比标签多，截取前面的数据
      // 如果数据比标签少，用0填充
      const adjustedData = labels.map((_, index) => data[index] || 0)
      
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          backgroundColor: 'rgba(15, 15, 35, 0.9)',
          borderColor: 'rgba(79, 172, 254, 0.5)',
          textStyle: {
            color: '#ffffff',
            fontSize: 14
          }
        },
        xAxis: {
          type: 'category',
          data: labels,
          axisLabel: {
            rotate: labels.length > 15 ? 45 : 0,
            fontSize: labels.length > 20 ? 11 : 13,
            color: '#e0e0e0',
            fontWeight: 500
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.3)'
            }
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.1)'
            }
          }
        },
        yAxis: {
          type: 'value',
          name: '销售额（万元）',
          nameTextStyle: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          },
          axisLabel: {
            color: '#e0e0e0',
            fontSize: 12
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.1)'
            }
          }
        },
        series: [{
          data: adjustedData,
          type: 'line',
          smooth: true,
          itemStyle: {
            color: '#4facfe'
          },
          lineStyle: {
            width: 3,
            shadowColor: 'rgba(79, 172, 254, 0.5)',
            shadowBlur: 10
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(79, 172, 254, 0.3)' },
              { offset: 1, color: 'rgba(79, 172, 254, 0.05)' }
            ])
          }
        }]
      }
      
      this.salesTrendChart.setOption(option, { notMerge: true })
      console.log('Sales trend chart updated')
    },
    updateCategoryChart(categoryData) {
      if (!this.categoryChart) {
        console.error('Category chart not initialized')
        return
      }
      
      console.log('Updating category chart with data:', categoryData)
      
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          backgroundColor: 'rgba(15, 15, 35, 0.9)',
          borderColor: 'rgba(79, 172, 254, 0.5)',
          textStyle: {
            color: '#ffffff',
            fontSize: 14
          }
        },
        legend: {
          orient: 'vertical',
          right: 10,
          top: 'center',
          textStyle: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          }
        },
        series: [{
          name: '品类占比',
          type: 'pie',
          radius: '65%',
          data: categoryData || [],
          label: {
            color: '#ffffff',
            fontSize: 13,
            fontWeight: 500
          },
          labelLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.5)'
            }
          }
        }]
      }
      
      this.categoryChart.setOption(option, { notMerge: true })
      console.log('Category chart updated')
    },
    updateRegionChart(regionData) {
      if (!this.regionChart) {
        console.error('Region chart not initialized')
        return
      }
      
      console.log('Updating region chart with data:', regionData)
      
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          backgroundColor: 'rgba(15, 15, 35, 0.9)',
          borderColor: 'rgba(79, 172, 254, 0.5)',
          textStyle: {
            color: '#ffffff',
            fontSize: 14
          }
        },
        xAxis: {
          type: 'category',
          data: ['华东', '华北', '华南', '西部'],
          axisLabel: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.3)'
            }
          }
        },
        yAxis: {
          type: 'value',
          name: '销售额（万元）',
          nameTextStyle: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          },
          axisLabel: {
            color: '#e0e0e0',
            fontSize: 12
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.1)'
            }
          }
        },
        series: [{
          data: regionData || [],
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
      
      this.regionChart.setOption(option, { notMerge: true })
      console.log('Region chart updated')
    },
    updateRepurchaseChart(repurchaseData) {
      if (!this.repurchaseChart) {
        console.error('Repurchase chart not initialized')
        return
      }
      
      // 处理数据格式
      const data = repurchaseData?.data || repurchaseData || []
      const values = Array.isArray(data) ? data.map(item => item.value || item) : [0, 0, 0]
      
      console.log('Updating repurchase chart with data:', values)
      
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          backgroundColor: 'rgba(15, 15, 35, 0.9)',
          borderColor: 'rgba(79, 172, 254, 0.5)',
          textStyle: {
            color: '#ffffff',
            fontSize: 14
          }
        },
        xAxis: {
          type: 'category',
          data: ['新客', '老客', '复购客'],
          axisLabel: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.3)'
            }
          }
        },
        yAxis: {
          type: 'value',
          name: '用户数量',
          nameTextStyle: {
            color: '#e0e0e0',
            fontSize: 13,
            fontWeight: 500
          },
          axisLabel: {
            color: '#e0e0e0',
            fontSize: 12
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(79, 172, 254, 0.1)'
            }
          }
        },
        series: [{
          data: values.length > 0 ? values : [0, 0, 0],
          type: 'bar',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#43e97b' },
              { offset: 1, color: '#38f9d7' }
            ]),
            borderRadius: [5, 5, 0, 0]
          },
          barWidth: '50%'
        }]
      }
      
      this.repurchaseChart.setOption(option, { notMerge: true })
      console.log('Repurchase chart updated')
    },
    updateFunnelChart() {
      if (!this.funnelChart) {
        console.error('Funnel chart not initialized')
        return
      }
      
      const option = {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
          {
            name: '转化率',
            type: 'funnel',
            left: '10%',
            top: 20,
            bottom: 20,
            width: '80%',
            min: 0,
            max: 100,
            minSize: '0%',
            maxSize: '100%',
            sort: 'descending',
            gap: 4,
            label: {
              show: true,
              position: 'inside',
              formatter: '{b}\n{c}%',
              color: '#fff',
              fontSize: 12
            },
            labelLine: {
              length: 10,
              lineStyle: {
                width: 1,
                type: 'solid'
              }
            },
            itemStyle: {
              borderColor: '#1a1a2e',
              borderWidth: 2
            },
            emphasis: {
              label: {
                fontSize: 14
              }
            },
            data: [
              { value: 100, name: '浏览', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#00f2fe' }, { offset: 1, color: '#4facfe' }]) } },
              { value: 80, name: '点击', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#4facfe' }, { offset: 1, color: '#43e97b' }]) } },
              { value: 60, name: '加购', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#43e97b' }, { offset: 1, color: '#fa709a' }]) } },
              { value: 40, name: '下单', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#fa709a' }, { offset: 1, color: '#fee140' }]) } },
              { value: 25, name: '支付', itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#fee140' }, { offset: 1, color: '#f093fb' }]) } }
            ]
          }
        ]
      }
      
      this.funnelChart.setOption(option, { notMerge: true })
      console.log('Funnel chart updated')
    },
    updateGaugeChart(data) {
      if (!this.gaugeChart) {
        console.error('Gauge chart not initialized')
        return
      }
      
      const orderCompletionRate = parseFloat(data.repurchaseRate) || 32.5
      
      const option = {
        series: [
          {
            type: 'gauge',
            startAngle: 200,
            endAngle: -20,
            min: 0,
            max: 100,
            splitNumber: 10,
            radius: '85%',
            center: ['50%', '55%'],
            axisLine: {
              lineStyle: {
                width: 20,
                color: [
                  [0.3, new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#ff6b6b' }, { offset: 1, color: '#ffa500' }])],
                  [0.7, new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#ffa500' }, { offset: 1, color: '#43e97b' }])],
                  [1, new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#43e97b' }, { offset: 1, color: '#00f2fe' }])]
                ]
              }
            },
            pointer: {
              itemStyle: {
                color: '#4facfe'
              },
              length: '60%',
              width: 6
            },
            axisTick: {
              distance: -20,
              length: 6,
              lineStyle: {
                color: '#fff',
                width: 2
              }
            },
            splitLine: {
              distance: -20,
              length: 14,
              lineStyle: {
                color: '#fff',
                width: 3
              }
            },
            axisLabel: {
              color: '#a0a0a0',
              distance: 25,
              fontSize: 12
            },
            detail: {
              valueAnimation: true,
              formatter: '{value}%',
              color: '#4facfe',
              fontSize: 28,
              fontWeight: 'bold',
              offsetCenter: [0, '70%']
            },
            title: {
              offsetCenter: [0, '90%'],
              color: '#a0a0a0',
              fontSize: 14
            },
            data: [
              {
                value: orderCompletionRate,
                name: '订单完成率'
              }
            ]
          }
        ]
      }
      
      this.gaugeChart.setOption(option, { notMerge: true })
      console.log('Gauge chart updated')
    }
  }
}
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
  background: linear-gradient(135deg, #0c0c1e 0%, #1a1a2e 50%, #16213e 100%);
  min-height: 100vh;
}

.section-title {
  text-align: center;
  margin-bottom: 30px;
  font-size: 32px;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(79, 172, 254, 0.5);
  letter-spacing: 3px;
  font-weight: 600;
}

.dashboard-filter {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  padding: 20px;
  background: rgba(26, 26, 46, 0.95);
  border-radius: 12px;
  border: 1px solid rgba(79, 172, 254, 0.3);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.15);
}

.tech-input :deep(.el-input__wrapper) {
  background: rgba(15, 15, 35, 0.95) !important;
  border: 1px solid rgba(79, 172, 254, 0.4) !important;
  box-shadow: none !important;
}

.tech-input :deep(.el-input__inner) {
  color: #ffffff !important;
  font-weight: 500;
}

.tech-input :deep(.el-input__prefix),
.tech-input :deep(.el-input__suffix) {
  color: #4facfe !important;
}

.tech-input :deep(.el-select__placeholder) {
  color: #b0b0b0 !important;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.overview-card {
  height: 140px;
}

.tech-card {
  background: rgba(26, 26, 46, 0.8) !important;
  border: 1px solid rgba(79, 172, 254, 0.2) !important;
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.1), inset 0 0 15px rgba(79, 172, 254, 0.05) !important;
  transition: all 0.3s ease !important;
  backdrop-filter: blur(10px);
}

.tech-card:hover {
  border-color: rgba(79, 172, 254, 0.5) !important;
  box-shadow: 0 0 25px rgba(79, 172, 254, 0.2), inset 0 0 20px rgba(79, 172, 254, 0.1) !important;
  transform: translateY(-2px);
}

.tech-card :deep(.el-card__header) {
  background: rgba(26, 26, 46, 0.9);
  border-bottom: 1px solid rgba(79, 172, 254, 0.2);
}

.card-header {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-title {
  font-size: 15px;
  color: #e0e0e0;
  margin-bottom: 10px;
  font-weight: 500;
}

.card-value {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 5px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
}

.card-change {
  font-size: 15px;
  font-weight: 600;
}

.positive {
  color: #43e97b;
  text-shadow: 0 0 10px rgba(67, 233, 123, 0.6);
}

.negative {
  color: #ff6b6b;
  text-shadow: 0 0 10px rgba(255, 107, 107, 0.6);
}

.card-header {
  display: flex;
  align-items: center;
  font-size: 17px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 1px;
}

.charts-area {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.chart-card {
  height: 400px;
}

.chart-wrapper {
  height: 340px;
  position: relative;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 300px;
}

@media (max-width: 768px) {
  .charts-area {
    grid-template-columns: 1fr;
  }
  
  .chart-card {
    height: 350px;
  }
  
  .chart-wrapper {
    height: 290px;
  }
  
  .dashboard-filter {
    flex-direction: column;
  }
  
  .section-title {
    font-size: 24px;
  }
}
</style>