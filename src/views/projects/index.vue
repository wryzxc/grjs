<template>
  <MainLayout>
    <div class="projects-container">
      <h2 class="section-title">项目作品集</h2>
      
      <!-- 项目筛选标签 -->
      <div class="filter-tags">
        <el-tag
          v-for="tag in tags"
          :key="tag.value"
          :type="activeTag === tag.value ? 'primary' : ''"
          @click="filterProjects(tag.value)"
          class="filter-tag"
        >
          {{ tag.label }}
        </el-tag>
      </div>

      <!-- 项目卡片瀑布流 -->
      <div class="projects-grid" v-loading="loading">
        <el-card
          v-for="project in filteredProjects"
          :key="project.id"
          class="project-card"
          @click="goToProjectDetail(project.id)"
        >
          <div class="project-cover">
            <img :src="project.cover" alt="项目封面" />
          </div>
          <div class="project-info">
            <h3>{{ project.name }}</h3>
            <p class="project-period">{{ project.period }}</p>
            <div class="project-tech">
              <el-tag size="small">{{ project.tech }}</el-tag>
            </div>
            <p class="project-desc">{{ project.description }}</p>
            <div class="project-result">
              <el-badge :value="project.result" type="success" />
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import { ElMessage } from 'element-plus'
import { get } from '@/api/request.js'

const router = useRouter()

// 加载状态
const loading = ref(false)

// 筛选标签
const tags = [
  { label: '全部', value: 'all' },
  { label: '电商数据分析', value: '电商数据分析' },
  { label: '用户运营分析', value: '用户运营分析' },
  { label: '市场调研分析', value: '市场调研分析' },
  { label: '业务复盘分析', value: '业务复盘分析' }
]

// 激活的标签
const activeTag = ref('all')

// 项目数据
const projects = ref([])

// 获取项目列表
const fetchProjects = async () => {
  loading.value = true
  try {
    const res = await get('/projects')
    projects.value = res
  } catch (error) {
    ElMessage.error(error.message || '获取项目列表失败')
  } finally {
    loading.value = false
  }
}

// 初始化数据
onMounted(() => {
  fetchProjects()
})

// 筛选后的项目
const filteredProjects = computed(() => {
  if (activeTag.value === 'all') {
    return projects.value
  }
  return projects.value.filter(project => project.category === activeTag.value)
})

// 筛选项目
const filterProjects = (tag) => {
  activeTag.value = tag
}

// 跳转到项目详情页
const goToProjectDetail = (id) => {
  router.push(`/project/${id}`)
}
</script>

<style scoped>
.projects-container {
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

.filter-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
  justify-content: center;
}

.filter-tag {
  cursor: pointer;
  padding: 5px 15px;
  font-size: 14px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.project-card {
  cursor: pointer;
  transition: all 0.3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.project-cover {
  height: 200px;
  overflow: hidden;
  margin-bottom: 15px;
}

.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-cover img {
  transform: scale(1.05);
}

.project-info {
  padding: 0 10px 10px;
}

.project-info h3 {
  margin: 0 0 10px 0;
  font-size: 18px;
}

.project-period {
  color: #666;
  font-size: 14px;
  margin: 0 0 10px 0;
}

.project-tech {
  margin: 0 0 10px 0;
}

.project-desc {
  margin: 0 0 10px 0;
  line-height: 1.5;
  color: #333;
  font-size: 14px;
}

.project-result {
  margin-top: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .section-title {
    font-size: 28px;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .project-cover {
    height: 150px;
  }
}
</style>
