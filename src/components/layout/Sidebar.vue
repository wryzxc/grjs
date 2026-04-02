<template>
  <el-aside
    class="sidebar"
    :class="{ 'sidebar-collapsed': isCollapsed, 'sidebar-mobile': isMobile }"
  >
    <div class="sidebar-content">
      <el-menu
        :default-active="activeIndex"
        class="sidebar-menu"
        background-color="#fff"
        text-color="#333"
        active-text-color="#409EFF"
        @select="handleMenuSelect"
      >
        <el-menu-item index="home">
          <el-icon><House /></el-icon>
          <span v-if="!isCollapsed">首页</span>
        </el-menu-item>
        <el-menu-item index="about">
          <el-icon><User /></el-icon>
          <span v-if="!isCollapsed">关于我</span>
        </el-menu-item>
        <el-menu-item index="skills">
          <el-icon><Star /></el-icon>
          <span v-if="!isCollapsed">专业技能</span>
        </el-menu-item>
        <el-menu-item index="projects">
          <el-icon><Document /></el-icon>
          <span v-if="!isCollapsed">项目作品集</span>
        </el-menu-item>
        <el-menu-item index="dashboard">
          <el-icon><DataAnalysis /></el-icon>
          <span v-if="!isCollapsed">数据看板</span>
        </el-menu-item>
        <el-menu-item index="contact">
          <el-icon><Message /></el-icon>
          <span v-if="!isCollapsed">联系我</span>
        </el-menu-item>
        <el-menu-item index="admin" v-if="isAdmin">
          <el-icon><Setting /></el-icon>
          <span v-if="!isCollapsed">后台管理</span>
        </el-menu-item>
      </el-menu>
    </div>
  </el-aside>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { House, User, Star, Document, DataAnalysis, Message, Setting } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 响应式状态
const isCollapsed = ref(false)
const isMobile = ref(false)
const activeIndex = ref('home')
const isAdmin = ref(false)

// 监听路由变化，更新激活的菜单项
watch(() => route.path, (newPath) => {
  updateActiveIndex(newPath)
})

// 初始化时检查屏幕尺寸和用户状态
onMounted(() => {
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
  window.addEventListener('toggle-sidebar', handleToggleSidebar)
  updateActiveIndex(route.path)
  checkAdminStatus()
})

// 检查屏幕尺寸
const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768
  if (isMobile.value) {
    isCollapsed.value = true
  }
}

// 检查管理员状态
const checkAdminStatus = () => {
  const token = localStorage.getItem('token')
  isAdmin.value = !!token
}

// 处理侧边栏切换
const handleToggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

// 更新激活的菜单项
const updateActiveIndex = (path) => {
  const pathMap = {
    '/': 'home',
    '/about': 'about',
    '/skills': 'skills',
    '/projects': 'projects',
    '/dashboard': 'dashboard',
    '/contact': 'contact',
    '/admin': 'admin'
  }
  activeIndex.value = pathMap[path] || 'home'
}

// 处理菜单选择
const handleMenuSelect = (key) => {
  const pathMap = {
    home: '/',
    about: '/about',
    skills: '/skills',
    projects: '/projects',
    dashboard: '/dashboard',
    contact: '/contact',
    admin: '/admin/info'
  }
  router.push(pathMap[key])
  
  // 在移动端点击后自动收起侧边栏
  if (isMobile.value) {
    isCollapsed.value = true
  }
}
</script>

<style scoped>
.sidebar {
  width: 200px;
  min-height: calc(100vh - 60px);
  background-color: #fff;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 60px;
  left: 0;
  transition: all 0.3s ease;
  z-index: 999;
  overflow-y: auto;
}

.sidebar-collapsed {
  width: 60px;
}

.sidebar-mobile {
  width: 200px;
  position: fixed;
  left: -200px;
}

.sidebar-mobile:not(.sidebar-collapsed) {
  left: 0;
}

.sidebar-content {
  padding: 20px 0;
}

.sidebar-menu {
  border-right: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    width: 200px;
    left: -200px;
  }
  
  .sidebar:not(.sidebar-collapsed) {
    left: 0;
  }
}
</style>