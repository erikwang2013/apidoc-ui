import type { AxiosError } from 'axios'

/**
 * 500/断网时错误页 iframe 的地址：附带 POST 表单参数，并仅放行 http(s) 地址。
 */
export const buildErrorIframeUrl = (error: AxiosError<any>): string => {
  if (!error || !error.config) return ''
  const isServerError = error.response?.status == 500
  const isNetworkError = !error.response && error.message == 'Network Error'
  if (!isServerError && !isNetworkError) return ''
  const rawUrl = `${error.config.baseURL || ''}${error.config.url || ''}`
  if (!rawUrl) return ''
  let protocol = ''
  try {
    protocol = new URL(rawUrl, 'http://localhost').protocol
  } catch (e) {
    return ''
  }
  if (protocol !== 'http:' && protocol !== 'https:') return ''
  const query: string[] = []
  if (error.config.method == 'post' && error.config.data) {
    let data: unknown = error.config.data
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data)
      } catch (e) {
        data = undefined
      }
    }
    if (data && typeof data === 'object') {
      for (const key of Object.keys(data)) {
        const val = encodeURIComponent((data as Record<string, unknown>)[key] as any)
        if (val) query.push(`${encodeURIComponent(key)}=${val}`)
      }
    }
  }
  if (!query.length) return rawUrl
  return `${rawUrl}${rawUrl.includes('?') ? '&' : '?'}${query.join('&')}`
}
