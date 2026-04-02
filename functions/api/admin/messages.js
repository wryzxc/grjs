/**
 * 管理员留言管理接口
 * GET /api/admin/messages - 获取所有留言（需要认证）
 */

import { extractToken, verifyToken } from '../../utils/jwt.js'
import { successResponse, errorResponse } from '../../utils/response.js'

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
 * 获取所有留言（需要管理员认证）
 * GET /api/admin/messages
 */
export async function onRequestGet(context) {
  try {
    const { request, env } = context
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 查询所有留言，按创建时间倒序
    const { results } = await env.DB.prepare(
      `SELECT id, name, email, company, content, status, created_at, updated_at 
       FROM messages 
       ORDER BY created_at DESC`
    ).all()
    
    return successResponse(results || [])
    
  } catch (error) {
    console.error('获取留言列表失败:', error)
    return errorResponse('获取留言列表失败', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
