/**
 * 响应工具函数
 * 统一处理API响应格式
 */

/**
 * CORS响应头
 */
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json'
}

/**
 * 成功响应
 * @param {object} data - 响应数据
 * @param {number} status - HTTP状态码
 * @returns {Response} Response对象
 */
export function successResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders
  })
}

/**
 * 错误响应
 * @param {string} message - 错误信息
 * @param {number} status - HTTP状态码
 * @returns {Response} Response对象
 */
export function errorResponse(message, status = 400) {
  return new Response(JSON.stringify({ message }), {
    status,
    headers: corsHeaders
  })
}

/**
 * 处理OPTIONS预检请求
 * @returns {Response} Response对象
 */
export function handleOptions() {
  return new Response(null, { headers: corsHeaders })
}

/**
 * 解析请求体
 * @param {Request} request - HTTP请求对象
 * @returns {Promise<object>} 解析后的JSON对象
 */
export async function parseBody(request) {
  try {
    return await request.json()
  } catch {
    return {}
  }
}

/**
 * 验证必填字段
 * @param {object} body - 请求体
 * @param {string[]} fields - 必填字段列表
 * @returns {string|null} 错误信息或null
 */
export function validateRequired(body, fields) {
  for (const field of fields) {
    if (!body[field] || body[field].toString().trim() === '') {
      return `缺少必填字段: ${field}`
    }
  }
  return null
}
