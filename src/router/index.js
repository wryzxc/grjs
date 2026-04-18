import { createRouter, createWebHistory } from 'vue-router'

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/home/index.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/about/index.vue'),
    meta: { title: '关于我' }
  },
  {
    path: '/skills',
    name: 'Skills',
    component: () => import('../views/skills/index.vue'),
    meta: { title: '专业技能' }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/projects/index.vue'),
    meta: { title: '项目作品集' }
  },
  {
    path: '/project/:id',
    name: 'ProjectDetail',
    component: () => import('../views/projects/detail.vue'),
    meta: { title: '项目详情' }
  },
  {
    path: '/course/:name',
    name: 'CourseDetail',
    component: () => import('../views/course/detail.vue'),
    meta: { title: '课程介绍' }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/dashboard/index.vue'),
    meta: { title: '数据可视化看板' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/contact/index.vue'),
    meta: { title: '留言与联系' }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/admin/index.vue'),
    meta: { title: '后台管理', requireAuth: true },
    children: [
      {
        path: '',
        name: 'AdminHome',
        redirect: '/admin/info'
      },
      {
        path: 'info',
        name: 'AdminInfo',
        component: () => import('../views/admin/info.vue'),
        meta: { title: '个人信息管理' }
      },
      {
        path: 'projects',
        name: 'AdminProjects',
        component: () => import('../views/admin/projects.vue'),
        meta: { title: '项目管理' }
      },
      {
        path: 'messages',
        name: 'AdminMessages',
        component: () => import('../views/admin/messages.vue'),
        meta: { title: '留言管理' }
      },
      {
        path: 'stats',
        name: 'AdminStats',
        component: () => import('../views/admin/stats.vue'),
        meta: { title: '网站统计' }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/admin/login.vue'),
    meta: { title: '登录' }
  },
  // 404页面 - 捕获所有未匹配的路由
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/home/index.vue'),
    meta: { title: '页面未找到' }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
  // 滚动行为
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 个人作品集` : '个人作品集'
  
  // 检查是否需要登录
  if (to.meta.requireAuth) {
    const token = localStorage.getItem('token')
    if (token) {
      next()
    } else {
      next('/login')
    }
  } else {
    next()
  }
})

export default router
