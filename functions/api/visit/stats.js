/**
 * 访问统计接口
 * GET /api/visit/stats - 获取访问统计数据
 */

import { successResponse, errorResponse } from '../../utils/response.js'

/**
 * 获取访问统计数据
 * GET /api/visit/stats
 */
export async function onRequestGet(context) {
  try {
    const { env } = context
    
    // 查询最近30天的访问统计
    const { results } = await env.DB.prepare(
      `SELECT date, SUM(visits) as visits 
       FROM visit_stats 
       WHERE date >= date('now', '-30 days')
       GROUP BY date 
       ORDER BY date ASC`
    ).all()
    
    return successResponse(results || [])
    
  } catch (error) {
    console.error('获取访问统计失败:', error)
    return errorResponse('获取访问统计失败', 500)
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
