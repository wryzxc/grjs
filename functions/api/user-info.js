/**
 * 个人信息接口
 * GET /api/user-info - 获取个人信息
 * PUT /api/admin/info - 更新个人信息（需要认证）
 */

import { extractToken, verifyToken } from '../utils/jwt.js'
import { successResponse, errorResponse, parseBody, validateRequired } from '../utils/response.js'

/**
 * 验证管理员权限
 * @param {Request} request - HTTP请求对象
 * @returns {object|null} 用户信息或null
 */
function verifyAuth(request) {
  const token = extractToken(request)
  if (!token) return null
  return verifyToken(token)
}

/**
 * 获取个人信息
 * GET /api/user-info
 */
export async function onRequestGet(context) {
  try {
    const { env } = context
    
    // 查询用户信息
    const userInfo = await env.DB.prepare(
      'SELECT id, name, major, school, email, phone, bio, created_at, updated_at FROM user_info WHERE id = 1'
    ).first()
    
    if (!userInfo) {
      return errorResponse('个人信息不存在', 404)
    }
    
    return successResponse(userInfo)
    
  } catch (error) {
    console.error('获取个人信息失败:', error)
    return errorResponse('获取个人信息失败', 500)
  }
}

/**
 * 更新个人信息（需要管理员认证）
 * PUT /api/admin/info
 */
export async function onRequestPut(context) {
  try {
    const { request, env } = context
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 解析请求体
    const body = await parseBody(request)
    
    // 参数校验
    const validationError = validateRequired(body, ['name', 'major', 'school'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { name, major, school, email, phone, bio } = body
    
    // 更新数据库
    await env.DB.prepare(
      `UPDATE user_info 
       SET name = ?, major = ?, school = ?, email = ?, phone = ?, bio = ?, updated_at = datetime('now')
       WHERE id = 1`
    ).bind(name, major, school, email || '', phone || '', bio || '').run()
    
    // 返回更新后的信息
    const updatedInfo = await env.DB.prepare(
      'SELECT * FROM user_info WHERE id = 1'
    ).first()
    
    return successResponse(updatedInfo)
    
  } catch (error) {
    console.error('更新个人信息失败:', error)
    return errorResponse('更新个人信息失败', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
