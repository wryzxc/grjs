<template>
  <el-header class="navbar">
    <div class="navbar-left">
      <el-button
        link
        class="menu-toggle"
        @click="toggleSidebar"
        v-if="!isMobile"
      >
        <el-icon><Menu /></el-icon>
      </el-button>
      <el-button
        link
        class="menu-toggle-mobile"
        @click="toggleSidebar"
        v-else
      >
        <el-icon><Menu /></el-icon>
      </el-button>
      <div class="logo-container" @click="navigate('/')">
        <el-avatar
          :size="40"
          src="/tx.jpg"
          class="logo-avatar"
        />
        <h1 class="logo">个人作品集</h1>
      </div>
    </div>
    <div class="navbar-right">
      <el-menu :default-active="activeIndex" mode="horizontal" background-color="transparent" text-color="#333" active-text-color="#409EFF">
        <el-menu-item index="home" @click="navigate('/')">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="about" @click="navigate('/about')">
          <el-icon><UserFilled /></el-icon>
          <span>关于我</span>
        </el-menu-item>
        <el-menu-item index="skills" @click="navigate('/skills')">
          <el-icon><StarFilled /></el-icon>
          <span>专业技能</span>
        </el-menu-item>
        <el-menu-item index="projects" @click="navigate('/projects')">
          <el-icon><FolderOpened /></el-icon>
          <span>项目作品集</span>
        </el-menu-item>
        <el-menu-item index="dashboard" @click="navigate('/dashboard')">
          <el-icon><DataAnalysis /></el-icon>
          <span>数据看板</span>
        </el-menu-item>
        <el-menu-item index="contact" @click="navigate('/contact')">
          <el-icon><ChatLineRound /></el-icon>
          <span>联系我</span>
        </el-menu-item>
      </el-menu>
    </div>
  </el-header>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, HomeFilled, UserFilled, StarFilled, FolderOpened, DataAnalysis, ChatLineRound } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 响应式状态
const isMobile = ref(false)
const activeIndex = ref('home')

// 监听路由变化，更新激活的菜单项
watch(() => route.path, (newPath) => {
  updateActiveIndex(newPath)
})

// 初始化时检查屏幕尺寸
onMounted(() => {
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
  updateActiveIndex(route.path)
})

// 检查屏幕尺寸
const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768
}

// 更新激活的菜单项
const updateActiveIndex = (path) => {
  const pathMap = {
    '/': 'home',
    '/about': 'about',
    '/skills': 'skills',
    '/projects': 'projects',
    '/dashboard': 'dashboard',
    '/contact': 'contact'
  }
  activeIndex.value = pathMap[path] || 'home'
}

// 导航到指定路径
const navigate = (path) => {
  router.push(path)
}

// 切换侧边栏
const toggleSidebar = () => {
  // 触发侧边栏切换事件
  const event = new CustomEvent('toggle-sidebar')
  window.dispatchEvent(event)
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background: rgba(15, 15, 35, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(79, 172, 254, 0.2);
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.navbar-left {
  display: flex;
  align-items: center;
}

.logo-container {
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logo-container:hover {
  opacity: 0.8;
  transform: scale(1.02);
}

.logo-avatar {
  margin-right: 10px;
  border: 2px solid rgba(79, 172, 254, 0.5);
}

.logo {
  font-size: 20px;
  font-weight: bold;
  margin: 0;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.menu-toggle {
  font-size: 20px;
  margin-right: 10px;
  color: #4facfe;
}

.menu-toggle-mobile {
  font-size: 20px;
  color: #4facfe;
}

.navbar-right {
  display: flex;
  align-items: center;
}

.navbar-right :deep(.el-menu) {
  border-bottom: none;
  background: transparent;
}

.navbar-right :deep(.el-menu-item) {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #b0b0b0;
  font-weight: 500;
}

.navbar-right :deep(.el-menu-item:hover) {
  color: #4facfe;
  background: rgba(79, 172, 254, 0.1);
}

.navbar-right :deep(.el-menu-item.is-active) {
  color: #4facfe;
  background: rgba(79, 172, 254, 0.15);
  border-bottom: 2px solid #4facfe;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar-right {
    display: none;
  }
  
  .logo {
    font-size: 16px;
  }
  
  .logo-avatar {
    width: 32px;
    height: 32px;
  }
}
</style>
