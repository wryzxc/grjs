/**
 * 用户登录接口
 * POST /api/auth/login
 * 
 * 请求体: { username: string, password: string }
 * 响应: { token: string }
 */

import { generateToken } from '../../utils/jwt.js'
import { successResponse, errorResponse, parseBody, validateRequired } from '../../utils/response.js'

/**
 * 验证用户凭据（查询D1数据库）
 * @param {D1Database} db - D1数据库实例
 * @param {string} username - 用户名
 * @param {string} password - 密码
 * @returns {Promise<object|null>} 用户信息或null
 */
async function verifyUser(db, username, password) {
  // 查询管理员表
  const user = await db.prepare(
    'SELECT * FROM admin WHERE username = ? AND password = ?'
  ).bind(username, password).first()
  
  return user
}

/**
 * 主处理函数
 */
export async function onRequestPost(context) {
  try {
    const { request, env } = context
    
    // 解析请求体
    const body = await parseBody(request)
    
    // 参数校验
    const validationError = validateRequired(body, ['username', 'password'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { username, password } = body
    
    // 验证用户
    const user = await verifyUser(env.DB, username, password)
    
    if (!user) {
      return errorResponse('账号或密码错误', 401)
    }
    
    // 生成JWT令牌
    const token = generateToken({ 
      id: user.id, 
      username: user.username 
    })
    
    // 返回令牌
    return successResponse({ token })
    
  } catch (error) {
    console.error('登录失败:', error)
    return errorResponse('登录失败，请稍后重试', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
