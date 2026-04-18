<template>
  <MainLayout>
    <div class="about-container" v-loading="loading">
      <!-- 个人简介 -->
      <el-card class="about-card">
        <template #header>
          <div class="card-header">
            <el-icon><User /></el-icon>
            <span>个人简介</span>
          </div>
        </template>
        <div class="about-content">
          <p>{{ userInfo.bio || '暂无个人简介' }}</p>
        </div>
      </el-card>

      <!-- 教育经历 -->
      <el-card class="about-card">
        <template #header>
          <div class="card-header">
            <el-icon><School /></el-icon>
            <span>教育经历</span>
          </div>
        </template>
        <div class="education-content">
          <div class="education-item">
            <h3>{{ userInfo.school || '广东科学技术职业学院' }}</h3>
            <p class="education-period">2022年9月 - 2026年6月</p>
            <p class="education-major">商学院 {{ userInfo.major || '商务数据分析与应用' }}专业（24届）</p>
            <div class="education-details">
              <p><strong>GPA：</strong>3.8/4.0</p>
              <p><strong>主修课程：</strong>数据分析基础、统计学、Python编程、SQL数据库、商业智能、市场调研与分析、电商数据分析、用户行为分析</p>
              <p><strong>在校荣誉：</strong>优秀学生奖学金、三好学生、数据分析竞赛二等奖</p>
              <p><strong>在校经历：</strong>数据分析社团成员，参与校园数据可视化项目</p>
            </div>
          </div>
        </div>
      </el-card>

      <!-- 求职意向 -->
      <el-card class="about-card">
        <template #header>
          <div class="card-header">
            <el-icon><Briefcase /></el-icon>
            <span>求职意向</span>
          </div>
        </template>
        <div class="job-content">
          <div class="job-item">
            <p><strong>目标岗位：</strong>数据分析师、商务分析师、市场分析师、运营分析师</p>
            <p><strong>期望城市：</strong>广州、深圳、珠海</p>
            <p><strong>到岗时间：</strong>2025年7月</p>
            <p><strong>期望薪资：</strong>8000-12000元/月</p>
          </div>
        </div>
      </el-card>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import { User, School, Briefcase } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { get } from '@/api/request.js'

// 加载状态
const loading = ref(false)

// 用户信息
const userInfo = ref({
  name: '',
  major: '',
  school: '',
  email: '',
  phone: '',
  bio: ''
})

// 获取用户信息
const fetchUserInfo = async () => {
  loading.value = true
  try {
    const res = await get('/api/user-info')
    userInfo.value = res
  } catch (error) {
    ElMessage.error(error.message || '获取个人信息失败')
  } finally {
    loading.value = false
  }
}

// 初始化数据
onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped>
.about-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about-card {
  margin-bottom: 20px;
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(79, 172, 254, 0.2);
  box-shadow: 0 0 15px rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
  border-radius: 12px;
}

.about-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 25px rgba(79, 172, 254, 0.2);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 1px;
}

.about-content {
  line-height: 1.8;
  color: #e0e0e0;
}

.education-content {
  line-height: 1.6;
}

.education-item {
  margin-bottom: 20px;
}

.education-item h3 {
  color: #4facfe;
  font-size: 18px;
  font-weight: 600;
}

.education-period {
  color: #b0b0b0;
  font-size: 14px;
  margin: 5px 0;
}

.education-major {
  font-weight: bold;
  margin: 5px 0 15px 0;
  color: #e0e0e0;
}

.education-details p {
  margin: 8px 0;
  color: #e0e0e0;
}

.education-details strong {
  color: #4facfe;
}

.job-content {
  line-height: 1.8;
}

.job-item p {
  margin: 10px 0;
  color: #e0e0e0;
}

.job-item strong {
  color: #4facfe;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .about-card {
    margin-bottom: 15px;
  }
  
  .card-header {
    font-size: 16px;
  }
  
  .education-details p {
    font-size: 14px;
  }
  
  .job-item p {
    font-size: 14px;
  }
}
</style>
