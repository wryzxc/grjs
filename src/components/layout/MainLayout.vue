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
        <div class="footer-section">
          <h3>关于本站</h3>
          <p>个人作品集网站，展示数据分析项目和专业技能</p>
          <p>使用 Vue3 + Vite + Element Plus 构建</p>
        </div>
        <div class="footer-section">
          <h3>联系方式</h3>
          <p>邮箱：zhangsan@example.com</p>
          <p>电话：13800138000</p>
          <p>地址：广东省珠海市</p>
        </div>
        <div class="footer-section">
          <h3>快速链接</h3>
          <div class="footer-links">
            <a @click="navigate('/')">首页</a>
            <a @click="navigate('/about')">关于我</a>
            <a @click="navigate('/projects')">项目作品集</a>
            <a @click="navigate('/contact')">联系我</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 个人作品集 | 广东科学技术职业学院 商学院 商务数据分析与应用专业</p>
        <p>备案号：粤ICP备12345678号 | 访问量：{{ visitCount }}</p>
      </div>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from './Navbar.vue'
import Sidebar from './Sidebar.vue'

const router = useRouter()

// 访问量
const visitCount = ref(1234)

// 导航函数
const navigate = (path) => {
  router.push(path)
}

// 初始化时获取访问量
onMounted(() => {
  // 静态数据，无需请求后端
  visitCount.value = 1234
})
</script>

<style scoped>
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c1e 0%, #1a1a2e 50%, #16213e 100%);
}

.main-content {
  margin-top: 60px;
  margin-left: 200px;
  padding: 20px;
  min-height: calc(100vh - 300px);
  transition: all 0.3s ease;
}

.footer {
  margin-left: 200px;
  padding: 40px 20px 20px;
  background: rgba(15, 15, 35, 0.95);
  border-top: 1px solid rgba(79, 172, 254, 0.2);
  backdrop-filter: blur(10px);
  color: #e0e0e0;
  transition: all 0.3s ease;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto 30px;
}

.footer-section h3 {
  margin-bottom: 15px;
  font-size: 18px;
  color: #ffffff;
  font-weight: 600;
  letter-spacing: 1px;
}

.footer-section p {
  margin: 8px 0;
  font-size: 14px;
  color: #b0b0b0;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-links a {
  color: #4facfe;
  text-decoration: none;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.footer-links a:hover {
  color: #00f2fe;
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.5);
  transform: translateX(5px);
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid rgba(79, 172, 254, 0.15);
  font-size: 14px;
  color: #808080;
}

.footer-bottom p {
  margin: 5px 0;
  color: #808080;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }
  
  .footer {
    margin-left: 0;
    padding: 30px 15px 15px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .footer-section h3 {
    font-size: 16px;
  }
  
  .footer-section p,
  .footer-links a {
    font-size: 13px;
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
