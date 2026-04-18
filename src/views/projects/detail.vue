<template>
  <MainLayout>
    <div class="project-detail" v-loading="loading">
      <!-- 项目基本信息 -->
      <el-card class="detail-card" v-if="project">
        <template #header>
          <div class="card-header">
            <el-icon><Document /></el-icon>
            <span>项目详情</span>
          </div>
        </template>
        <div class="project-info">
          <h1>{{ project.name }}</h1>
          <div class="project-meta">
            <p><strong>项目周期：</strong>{{ project.period }}</p>
            <p><strong>核心技术：</strong>
              <el-tag size="small" class="tech-tag">{{ project.tech }}</el-tag>
            </p>
            <p><strong>项目成果：</strong>{{ project.result }}</p>
            <p><strong>项目分类：</strong>
              <el-tag size="small" type="primary">{{ project.category }}</el-tag>
            </p>
          </div>
          <div class="project-cover" v-if="project.cover">
            <img 
              :src="project.cover" 
              alt="项目封面" 
              @error="handleImageError"
            />
          </div>
        </div>
      </el-card>

      <!-- 项目描述 -->
      <el-card class="detail-card" v-if="project">
        <template #header>
          <div class="card-header">
            <el-icon><InfoFilled /></el-icon>
            <span>项目描述</span>
          </div>
        </template>
        <div class="section-content">
          <p>{{ project.description }}</p>
        </div>
      </el-card>

      <!-- 项目详情 -->
      <el-card class="detail-card" v-if="project">
        <template #header>
          <div class="card-header">
            <el-icon><DataAnalysis /></el-icon>
            <span>项目详情</span>
          </div>
        </template>
        <div class="section-content">
          <h3>项目背景</h3>
          <p>随着电商行业的快速发展，数据分析在业务决策中的重要性日益凸显。本项目旨在通过对销售数据的深入分析，为企业提供数据驱动的决策支持。</p>
          
          <h3>分析目标</h3>
          <p>1. 识别销售趋势和热点商品</p>
          <p>2. 分析用户购买行为</p>
          <p>3. 优化库存管理</p>
          <p>4. 提升销售业绩</p>
          
          <h3>数据来源</h3>
          <p>电商平台销售数据、用户行为数据、库存数据</p>
          
          <h3>分析方法</h3>
          <p>使用 Python 结合 Pandas 进行数据清洗和分析，Power BI 进行数据可视化</p>
          
          <h3>业务建议</h3>
          <p>1. 针对热销商品增加库存</p>
          <p>2. 优化促销策略，提高用户转化率</p>
          <p>3. 改善用户体验，提升复购率</p>
        </div>
      </el-card>

      <!-- 返回按钮 -->
      <div class="back-button">
        <el-button type="default" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          返回项目列表
        </el-button>
      </div>

      <!-- 错误状态 -->
      <div v-if="!project && !loading" class="error-state">
        <el-empty description="项目不存在" />
        <div class="back-button">
          <el-button type="default" @click="goBack">返回项目列表</el-button>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import { Document, InfoFilled, DataAnalysis, ArrowLeft } from '@element-plus/icons-vue'
import { ElMessage, ElEmpty } from 'element-plus'
import { get } from '@/api/request.js'

const router = useRouter()
const route = useRoute()

// 加载状态
const loading = ref(true)

// 项目数据
const project = ref(null)

// 获取项目详情
const fetchProject = async () => {
  const id = route.params.id
  if (!id) {
    ElMessage.error('项目ID不存在')
    loading.value = false
    return
  }
  
  loading.value = true
  try {
    const res = await get(`/api/project/${id}`)
    if (res.message) {
      ElMessage.error(res.message)
      project.value = null
    } else {
      project.value = res
    }
  } catch (error) {
    console.error('获取项目详情失败:', error)
    ElMessage.error('获取项目详情失败')
    project.value = null
  } finally {
    loading.value = false
  }
}

// 初始化时获取项目数据
onMounted(() => {
  fetchProject()
})

// 返回项目列表
const goBack = () => {
  router.push('/projects')
}

// 处理图片加载失败
const handleImageError = (event) => {
  // 设置默认封面图片
  event.target.src = 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg'
}
</script>

<style scoped>
.project-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 80vh;
}

.detail-card {
  margin-bottom: 20px;
  border: 1px solid #e4e7ed;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.project-info h1 {
  margin: 0 0 20px 0;
  font-size: 28px;
  color: #333;
}

.project-meta {
  margin-bottom: 20px;
  line-height: 1.8;
}

.project-meta p {
  margin: 10px 0;
  color: #333;
}

.tech-tag {
  margin-right: 10px;
}

.project-cover {
  margin-top: 20px;
  height: 400px;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f5f7fa;
}

.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-cover:hover img {
  transform: scale(1.02);
}

.section-content {
  line-height: 1.8;
  color: #333;
}

.section-content h3 {
  margin: 20px 0 10px 0;
  font-size: 18px;
  color: #333;
}

.section-content p {
  margin: 10px 0;
  text-align: justify;
}

.back-button {
  margin-top: 20px;
  text-align: center;
  margin-bottom: 40px;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  gap: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .project-info h1 {
    font-size: 24px;
  }
  
  .project-cover {
    height: 200px;
  }
  
  .section-content h3 {
    font-size: 16px;
  }
  
  .section-content p {
    font-size: 14px;
  }
}
</style>
