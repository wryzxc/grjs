/**
 * 总访问量接口
 * GET /api/visit/total - 获取总访问量
 */

import { successResponse, errorResponse } from '../../utils/response.js'

/**
 * 获取总访问量
 * GET /api/visit/total
 */
export async function onRequestGet(context) {
  try {
    const { env } = context
    
    // 查询总访问量
    const result = await env.DB.prepare(
      'SELECT COALESCE(SUM(visits), 0) as total FROM visit_stats'
    ).first()
    
    return successResponse({ count: result?.total || 0 })
    
  } catch (error) {
    console.error('获取总访问量失败:', error)
    return errorResponse('获取总访问量失败', 500)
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
