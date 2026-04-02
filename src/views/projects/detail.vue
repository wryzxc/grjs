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
              <el-tag size="small">{{ project.tech }}</el-tag>
            </p>
            <p><strong>项目成果：</strong>{{ project.result }}</p>
          </div>
          <div class="project-cover" v-if="project.cover">
            <img :src="project.cover" alt="项目封面" />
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

      <!-- 返回按钮 -->
      <div class="back-button">
        <el-button type="default" @click="goBack">返回项目列表</el-button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import { Document, InfoFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { get } from '@/api/request.js'

const router = useRouter()
const route = useRoute()

// 加载状态
const loading = ref(false)

// 项目数据
const project = ref(null)

// 获取项目详情
const fetchProject = async () => {
  const id = route.params.id
  if (!id) {
    ElMessage.error('项目ID不存在')
    return
  }
  
  loading.value = true
  try {
    const res = await get(`/projects/${id}`)
    project.value = res
  } catch (error) {
    ElMessage.error(error.message || '获取项目详情失败')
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
</script>

<style scoped>
.project-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
}

.project-info h1 {
  margin: 0 0 20px 0;
  font-size: 28px;
}

.project-meta {
  margin-bottom: 20px;
}

.project-meta p {
  margin: 10px 0;
}

.project-cover {
  margin-top: 20px;
  height: 400px;
  overflow: hidden;
}

.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.section-content {
  line-height: 1.8;
}

.back-button {
  margin-top: 20px;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .project-info h1 {
    font-size: 24px;
  }
  
  .project-cover {
    height: 200px;
  }
}
</style>
