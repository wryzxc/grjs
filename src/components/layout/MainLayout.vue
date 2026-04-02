<template>
  <div class="main-layout">
    <!-- 顶部导航栏 -->
    <Navbar />
    
    <!-- 侧边栏 -->
    <Sidebar />
    
    <!-- 主内容区域 -->
    <el-main class="main-content">
      <slot></slot>
    </el-main>
    
    <!-- 页脚 -->
    <el-footer class="footer">
      <div class="footer-content">
        <p>© 2026 个人作品集 | 广东科学技术职业学院 商学院 商务数据分析与应用专业</p>
        <p>备案号：粤ICP备12345678号</p>
        <p>访问量：{{ visitCount }}</p>
      </div>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Navbar from './Navbar.vue'
import Sidebar from './Sidebar.vue'

// 访问量
const visitCount = ref(0)

// 初始化时获取访问量
onMounted(() => {
  // 模拟获取访问量
  visitCount.value = 1234
  
  // 实际项目中可以从后端API获取
  // fetch('/api/visit/count')
  //   .then(response => response.json())
  //   .then(data => {
  //     visitCount.value = data.count
  //   })
})
</script>

<style scoped>
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  margin-top: 60px;
  margin-left: 200px;
  padding: 20px;
  min-height: calc(100vh - 120px);
  transition: all 0.3s ease;
}

.footer {
  margin-left: 200px;
  padding: 20px;
  background-color: #f8f9fa;
  text-align: center;
  transition: all 0.3s ease;
}

.footer-content {
  font-size: 14px;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }
  
  .footer {
    margin-left: 0;
  }
}

/* 侧边栏折叠时的样式 */
:deep(.sidebar-collapsed) + .main-content {
  margin-left: 60px;
}

:deep(.sidebar-collapsed) ~ .footer {
  margin-left: 60px;
}
</style>