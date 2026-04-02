<template>
  <div class="admin-container">
    <div class="admin-sidebar">
      <div class="admin-logo">
        <h2>后台管理</h2>
      </div>
      <el-menu
        :default-active="activeIndex"
        class="admin-menu"
        background-color="#f8f9fa"
        text-color="#333"
        active-text-color="#409EFF"
        @select="handleMenuSelect"
      >
        <el-menu-item index="info">
          <el-icon><User /></el-icon>
          <span>个人信息管理</span>
        </el-menu-item>
        <el-menu-item index="projects">
          <el-icon><Document /></el-icon>
          <span>项目管理</span>
        </el-menu-item>
        <el-menu-item index="messages">
          <el-icon><Message /></el-icon>
          <span>留言管理</span>
        </el-menu-item>
        <el-menu-item index="stats">
          <el-icon><DataAnalysis /></el-icon>
          <span>网站统计</span>
        </el-menu-item>
        <el-menu-item index="logout">
          <el-icon><SwitchButton /></el-icon>
          <span>退出登录</span>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="admin-content">
      <div class="admin-header">
        <h3>{{ currentPageTitle }}</h3>
      </div>
      <div class="admin-main">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { User, Document, Message, DataAnalysis, SwitchButton } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 激活的菜单项
const activeIndex = ref('info')

// 当前页面标题
const currentPageTitle = computed(() => {
  const pathMap = {
    '/admin/info': '个人信息管理',
    '/admin/projects': '项目管理',
    '/admin/messages': '留言管理',
    '/admin/stats': '网站统计'
  }
  return pathMap[route.path] || '后台管理'
})

// 监听路由变化，更新激活的菜单项
watch(() => route.path, (newPath) => {
  updateActiveIndex(newPath)
})

// 更新激活的菜单项
const updateActiveIndex = (path) => {
  const pathMap = {
    '/admin/info': 'info',
    '/admin/projects': 'projects',
    '/admin/messages': 'messages',
    '/admin/stats': 'stats'
  }
  activeIndex.value = pathMap[path] || 'info'
}

// 处理菜单选择
const handleMenuSelect = (key) => {
  if (key === 'logout') {
    // 退出登录
    localStorage.removeItem('token')
    router.push('/login')
  } else {
    // 跳转到对应的管理页面
    router.push(`/admin/${key}`)
  }
}
</script>

<style scoped>
.admin-container {
  display: flex;
  min-height: 100vh;
  background-color: #f5f7fa;
}

.admin-sidebar {
  width: 200px;
  background-color: #f8f9fa;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.admin-logo {
  padding: 20px;
  border-bottom: 1px solid #e4e7ed;
}

.admin-logo h2 {
  margin: 0;
  font-size: 18px;
  color: #409EFF;
  text-align: center;
}

.admin-menu {
  flex: 1;
  border-right: none;
}

.admin-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.admin-header {
  padding: 20px;
  background-color: white;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.admin-header h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.admin-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .admin-container {
    flex-direction: column;
  }
  
  .admin-sidebar {
    width: 100%;
    height: auto;
    flex-direction: row;
    overflow-x: auto;
  }
  
  .admin-logo {
    border-bottom: none;
    border-right: 1px solid #e4e7ed;
  }
  
  .admin-menu {
    flex: 1;
  }
}
</style>