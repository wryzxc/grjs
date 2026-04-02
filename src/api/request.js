/**
 * API请求封装
 * 适配Cloudflare Pages部署，使用相对路径调用同域名Functions
 */

// API基础URL - 使用相对路径，适配Cloudflare Pages同域名部署
const BASE_URL = '/api'

/**
 * 统一请求函数
 * @param {string} url - 请求路径
 * @param {object} options - 请求选项
 * @returns {Promise} - 返回Promise对象
 */
const request = async (url, options = {}) => {
  // 获取token用于认证
  const token = localStorage.getItem('token')
  
  // 构建请求配置
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    },
    ...options
  }

  // 构建完整URL
  const fullUrl = `${BASE_URL}${url}`

  try {
    const response = await fetch(fullUrl, config)
    
    // 处理响应
    if (!response.ok) {
      // 处理401未授权
      if (response.status === 401) {
        localStorage.removeItem('token')
        window.location.href = '/login'
        return Promise.reject(new Error('未授权，请重新登录'))
      }
      
      const error = await response.json()
      return Promise.reject(error)
    }

    // 检查是否有内容返回
    const contentType = response.headers.get('content-type')
    if (contentType && contentType.includes('application/json')) {
      return await response.json()
    }
    
    return await response.text()
  } catch (error) {
    console.error('请求失败:', error)
    return Promise.reject(error)
  }
}

/**
 * GET请求
 * @param {string} url - 请求路径
 * @param {object} params - 查询参数
 * @returns {Promise}
 */
export const get = (url, params = {}) => {
  // 构建查询字符串
  const queryString = Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&')
  
  const fullUrl = queryString ? `${url}?${queryString}` : url
  
  return request(fullUrl, {
    method: 'GET'
  })
}

/**
 * POST请求
 * @param {string} url - 请求路径
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export const post = (url, data = {}) => {
  return request(url, {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

/**
 * PUT请求
 * @param {string} url - 请求路径
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export const put = (url, data = {}) => {
  return request(url, {
    method: 'PUT',
    body: JSON.stringify(data)
  })
}

/**
 * DELETE请求
 * @param {string} url - 请求路径
 * @returns {Promise}
 */
export const del = (url) => {
  return request(url, {
    method: 'DELETE'
  })
}

// 导出默认请求对象
export default {
  get,
  post,
  put,
  delete: del
}
