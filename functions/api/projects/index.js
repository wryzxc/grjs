/**
 * 项目列表接口
 * GET /api/projects - 获取所有项目列表
 * POST /api/admin/projects - 创建新项目（需要认证）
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
 * 获取项目列表
 * GET /api/projects
 */
export async function onRequestGet(context) {
  try {
    const { env } = context
    
    // 查询所有项目，按创建时间倒序
    const { results } = await env.DB.prepare(
      `SELECT id, name, period, tech, result, category, description, cover, 
              created_at, updated_at 
       FROM projects 
       ORDER BY created_at DESC`
    ).all()
    
    return successResponse(results || [])
    
  } catch (error) {
    console.error('获取项目列表失败:', error)
    return errorResponse('获取项目列表失败', 500)
  }
}

/**
 * 创建新项目（需要管理员认证）
 * POST /api/admin/projects
 */
export async function onRequestPost(context) {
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
    const validationError = validateRequired(body, ['name', 'period', 'tech', 'result', 'category', 'description'])
    if (validationError) {
      return errorResponse(validationError, 400)
    }
    
    const { name, period, tech, result, category, description, cover } = body
    
    // 插入新项目
    const insertResult = await env.DB.prepare(
      `INSERT INTO projects (name, period, tech, result, category, description, cover, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`
    ).bind(name, period, tech, result, category, description, cover || '').run()
    
    // 获取插入的项目ID
    const projectId = insertResult.meta?.last_row_id
    
    // 返回新创建的项目
    const newProject = await env.DB.prepare(
      'SELECT * FROM projects WHERE id = ?'
    ).bind(projectId).first()
    
    return successResponse(newProject, 201)
    
  } catch (error) {
    console.error('创建项目失败:', error)
    return errorResponse('创建项目失败', 500)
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
