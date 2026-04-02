/**
 * JWT工具函数
 * 用于生成和验证JWT令牌
 */

// JWT密钥（生产环境应使用环境变量）
const JWT_SECRET = 'your-secret-key-change-in-production'

/**
 * 生成JWT令牌
 * @param {object} payload - 要编码的数据
 * @returns {string} JWT令牌
 */
export function generateToken(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = btoa(JSON.stringify({
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24小时过期
  }))
  
  // 简化的签名（生产环境应使用加密算法）
  const signature = btoa(`${header}.${body}.${JWT_SECRET}`)
  
  return `${header}.${body}.${signature}`
}

/**
 * 验证JWT令牌
 * @param {string} token - JWT令牌
 * @returns {object|null} 解码后的数据或null
 */
export function verifyToken(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    
    const payload = JSON.parse(atob(parts[1]))
    
    // 检查是否过期
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return null
    }
    
    return payload
  } catch (error) {
    return null
  }
}

/**
 * 从请求头中提取token
 * @param {Request} request - HTTP请求对象
 * @returns {string|null} token或null
 */
export function extractToken(request) {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader) return null
  return authHeader.replace('Bearer ', '')
}
