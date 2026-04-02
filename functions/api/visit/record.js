/**
 * 记录访问接口
 * POST /api/visit/record - 记录一次访问
 */

import { successResponse, errorResponse, parseBody } from '../../utils/response.js'

/**
 * 记录访问
 * POST /api/visit/record
 */
export async function onRequestPost(context) {
  try {
    const { request, env } = context
    
    // 解析请求体
    const body = await parseBody(request)
    const { ip, page } = body
    
    // 获取今天的日期
    const today = new Date().toISOString().split('T')[0]
    
    // 检查今天是否已有记录
    const existingRecord = await env.DB.prepare(
      'SELECT id, visits FROM visit_stats WHERE date = ? AND ip = ? AND page = ?'
    ).bind(today, ip || 'unknown', page || '/').first()
    
    if (existingRecord) {
      // 更新访问量
      await env.DB.prepare(
        'UPDATE visit_stats SET visits = visits + 1 WHERE id = ?'
      ).bind(existingRecord.id).run()
    } else {
      // 创建新记录
      await env.DB.prepare(
        `INSERT INTO visit_stats (date, visits, ip, page, created_at)
         VALUES (?, 1, ?, ?, datetime('now'))`
      ).bind(today, ip || 'unknown', page || '/').run()
    }
    
    return successResponse({ message: '访问记录成功' })
    
  } catch (error) {
    console.error('记录访问失败:', error)
    return errorResponse('记录访问失败', 500)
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
