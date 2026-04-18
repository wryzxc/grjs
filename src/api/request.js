/**
 * API请求封装 - 静态数据模式
 * 使用静态数据确保页面正常显示
 */

// 导入静态数据
import {
  projectsData,
  userInfoData,
  messagesData,
  statsData,
  skillsData,
  dashboardData
} from './data/staticData.js'

/**
 * 模拟请求函数 - 返回静态数据
 * @param {string} url - 请求路径
 * @param {object} options - 请求选项
 * @returns {Promise} - 返回Promise对象
 */
const request = async (url, options = {}) => {
  await new Promise(resolve => setTimeout(resolve, 50))
  
  if (url.includes('/api/projects')) {
    return projectsData
  } else if (url.includes('/api/project/') || url.includes('/api/projects/')) {
    const id = parseInt(url.split('/').pop())
    const project = projectsData.find(p => p.id === id)
    return project || { message: '项目不存在' }
  } else if (url.includes('/api/user-info') || url.includes('/api/userInfo')) {
    return userInfoData
  } else if (url.includes('/api/messages')) {
    return messagesData
  } else if (url.includes('/api/visit/stats')) {
    return statsData
  } else if (url.includes('/api/visit/count') || url.includes('/api/visit/total')) {
    const totalVisits = statsData.reduce((sum, day) => sum + day.visits, 0)
    return { count: totalVisits }
  } else if (url.includes('/api/auth/login')) {
    return { token: 'mock-token' }
  } else if (url.includes('/api/skills')) {
    return skillsData
  } else if (url.includes('/api/dashboard')) {
    return dashboardData
  }
  
  return { message: '成功' }
}

/**
 * GET请求
 * @param {string} url - 请求路径
 * @param {object} params - 查询参数
 * @returns {Promise}
 */
export const get = (url, params = {}) => {
  return request(url, { method: 'GET' })
}

/**
 * POST请求
 * @param {string} url - 请求路径
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export const post = (url, data = {}) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ message: '操作成功' })
    }, 50)
  })
}

/**
 * PUT请求
 * @param {string} url - 请求路径
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export const put = (url, data = {}) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ message: '更新成功' })
    }, 50)
  })
}

/**
 * DELETE请求
 * @param {string} url - 请求路径
 * @returns {Promise}
 */
export const del = (url) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ message: '删除成功' })
    }, 50)
  })
}

// 导出默认请求对象
export default {
  get,
  post,
  put,
  delete: del
}
