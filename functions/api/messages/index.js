/**
 * 留言接口
 * GET /api/messages - 获取审核通过的留言列表
 * POST /api/messages - 提交新留言
 * GET /api/admin/messages - 获取所有留言（需要认证）
 */

import { extractToken, verifyToken } from '../../utils/jwt.js'
import { successResponse, errorResponse, parseBody, validateRequired } from '../../utils/response.js'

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
 * 获取审核通过的留言列表
 * GET /api/messages
 */
export async function onRequestGet(context) {
  try {
    const { env } = context
    
    // 查询审核通过的留言，按创建时间倒序
    const { results } = await env.DB.prepare(
      `SELECT id, name, email, company, content, status, created_at, updated_at 
       FROM messages 
       WHERE status = 'approved'
       ORDER BY created_at DESC`
    ).all()
    
    return successResponse(results || [])
    
  } catch (error) {
    console.error('获取留言列表失败:', error)
    return errorResponse('获取留言列表失败', 500)
  }
}

/**
 * 提交新留言
 * POST /api/messages
 */
export async function onRequestPost(context) {
  try {
    const { request, env } = context
    
    // 解析请求体
    const body = await parseBody(request)
    
    // 参数校验
    const validationError = validateRequired(body, ['name', 'email', 'content'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { name, email, company, content } = body
    
    // 插入新留言，状态为待审核
    const insertResult = await env.DB.prepare(
      `INSERT INTO messages (name, email, company, content, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'pending', datetime('now'), datetime('now'))`
    ).bind(name, email, company || '', content).run()
    
    // 获取插入的留言ID
    const messageId = insertResult.meta?.last_row_id
    
    // 返回新创建的留言
    const newMessage = await env.DB.prepare(
      'SELECT * FROM messages WHERE id = ?'
    ).bind(messageId).first()
    
    return successResponse(newMessage, 201)
    
  } catch (error) {
    console.error('提交留言失败:', error)
    return errorResponse('提交留言失败', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
