<template>
  <el-header class="navbar">
    <div class="navbar-left">
      <el-button
        type="text"
        class="menu-toggle"
        @click="toggleSidebar"
        v-if="!isMobile"
      >
        <el-icon><Menu /></el-icon>
      </el-button>
      <el-button
        type="text"
        class="menu-toggle-mobile"
        @click="toggleSidebar"
        v-else
      >
        <el-icon><Menu /></el-icon>
      </el-button>
      <h1 class="logo">个人作品集</h1>
    </div>
    <div class="navbar-right">
      <el-menu :default-active="activeIndex" mode="horizontal" background-color="transparent" text-color="#333" active-text-color="#409EFF">
        <el-menu-item index="home" @click="navigate('/')">首页</el-menu-item>
        <el-menu-item index="about" @click="navigate('/about')">关于我</el-menu-item>
        <el-menu-item index="skills" @click="navigate('/skills')">专业技能</el-menu-item>
        <el-menu-item index="projects" @click="navigate('/projects')">项目作品集</el-menu-item>
        <el-menu-item index="dashboard" @click="navigate('/dashboard')">数据看板</el-menu-item>
        <el-menu-item index="contact" @click="navigate('/contact')">联系我</el-menu-item>
      </el-menu>
    </div>
  </el-header>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu } from '@element-plus/icons-vue'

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
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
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

.logo {
  font-size: 20px;
  font-weight: bold;
  margin: 0;
  color: #409EFF;
  margin-left: 10px;
}

.menu-toggle {
  font-size: 20px;
}

.menu-toggle-mobile {
  font-size: 20px;
}

.navbar-right {
  display: flex;
  align-items: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar-right {
    display: none;
  }
  
  .logo {
    font-size: 16px;
  }
}
</style>