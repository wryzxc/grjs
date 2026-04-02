/**
 * 单个项目详情接口
 * GET /api/projects/:id - 获取项目详情
 * PUT /api/projects/:id - 更新项目（需要认证）
 * DELETE /api/projects/:id - 删除项目（需要认证）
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
 * 获取项目详情
 * GET /api/projects/:id
 */
export async function onRequestGet(context) {
  try {
    const { env, params } = context
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return errorResponse('无效的项目ID', 400)
    }
    
    // 查询项目
    const project = await env.DB.prepare(
      'SELECT * FROM projects WHERE id = ?'
    ).bind(id).first()
    
    if (!project) {
      return errorResponse('项目不存在', 404)
    }
    
    return successResponse(project)
    
  } catch (error) {
    console.error('获取项目详情失败:', error)
    return errorResponse('获取项目详情失败', 500)
  }
}

/**
 * 更新项目（需要管理员认证）
 * PUT /api/projects/:id
 */
export async function onRequestPut(context) {
  try {
    const { request, env, params } = context
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return errorResponse('无效的项目ID', 400)
    }
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 解析请求体
    const body = await parseBody(request)
    
    // 参数校验
    const validationError = validateRequired(body, ['name', 'period', 'tech', 'result', 'category', 'description'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { name, period, tech, result, category, description, cover } = body
    
    // 检查项目是否存在
    const existingProject = await env.DB.prepare(
      'SELECT id FROM projects WHERE id = ?'
    ).bind(id).first()
    
    if (!existingProject) {
      return errorResponse('项目不存在', 404)
    }
    
    // 更新项目
    await env.DB.prepare(
      `UPDATE projects 
       SET name = ?, period = ?, tech = ?, result = ?, category = ?, description = ?, cover = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).bind(name, period, tech, result, category, description, cover || '', id).run()
    
    // 返回更新后的项目
    const updatedProject = await env.DB.prepare(
      'SELECT * FROM projects WHERE id = ?'
    ).bind(id).first()
    
    return successResponse(updatedProject)
    
  } catch (error) {
    console.error('更新项目失败:', error)
    return errorResponse('更新项目失败', 500)
  }
}

/**
 * 删除项目（需要管理员认证）
 * DELETE /api/projects/:id
 */
export async function onRequestDelete(context) {
  try {
    const { request, env, params } = context
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return errorResponse('无效的项目ID', 400)
    }
    
    // 验证权限
    const user = verifyAuth(request)
    if (!user) {
      return errorResponse('未授权，请先登录', 401)
    }
    
    // 检查项目是否存在
    const existingProject = await env.DB.prepare(
      'SELECT id FROM projects WHERE id = ?'
    ).bind(id).first()
    
    if (!existingProject) {
      return errorResponse('项目不存在', 404)
    }
    
    // 删除项目
    await env.DB.prepare(
      'DELETE FROM projects WHERE id = ?'
    ).bind(id).run()
    
    return successResponse({ message: '项目删除成功' })
    
  } catch (error) {
    console.error('删除项目失败:', error)
    return errorResponse('删除项目失败', 500)
  }
}

/**
 * 处理OPTIONS预检请求
 */
export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  })
}
