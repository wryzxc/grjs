/**
 * 单个留言管理接口
 * PUT /api/admin/messages/:id - 更新留言状态（需要认证）
 * DELETE /api/admin/messages/:id - 删除留言（需要认证）
 */

import { extractToken, verifyToken } from '../../../utils/jwt.js'
import { successResponse, errorResponse, parseBody, validateRequired } from '../../../utils/response.js'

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
 * 更新留言状态（需要管理员认证）
 * PUT /api/admin/messages/:id
 */
export async function onRequestPut(context) {
  try {
    const { request, env, params } = context
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return errorResponse('无效的留言ID', 400)
    }
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 解析请求体
    const body = await parseBody(request)
    
    // 参数校验
    const validationError = validateRequired(body, ['status'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { status } = body
    
    // 验证状态值
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return errorResponse('无效的状态值', 400)
    }
    
    // 检查留言是否存在
    const existingMessage = await env.DB.prepare(
      'SELECT id FROM messages WHERE id = ?'
    ).bind(id).first()
    
    if (!existingMessage) {
      return errorResponse('留言不存在', 404)
    }
    
    // 更新留言状态
    await env.DB.prepare(
      `UPDATE messages 
       SET status = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).bind(status, id).run()
    
    // 返回更新后的留言
    const updatedMessage = await env.DB.prepare(
      'SELECT * FROM messages WHERE id = ?'
    ).bind(id).first()
    
    return successResponse(updatedMessage)
    
  } catch (error) {
    console.error('更新留言状态失败:', error)
    return errorResponse('更新留言状态失败', 500)
  }
}

/**
 * 删除留言（需要管理员认证）
 * DELETE /api/admin/messages/:id
 */
export async function onRequestDelete(context) {
  try {
    const { request, env, params } = context
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return errorResponse('无效的留言ID', 400)
    }
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 检查留言是否存在
    const existingMessage = await env.DB.prepare(
      'SELECT id FROM messages WHERE id = ?'
    ).bind(id).first()
    
    if (!existingMessage) {
      return errorResponse('留言不存在', 404)
    }
    
    // 删除留言
    await env.DB.prepare(
      'DELETE FROM messages WHERE id = ?'
    ).bind(id).run()
    
    return successResponse({ message: '留言删除成功' })
    
  } catch (error) {
    console.error('删除留言失败:', error)
    return errorResponse('删除留言失败', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
