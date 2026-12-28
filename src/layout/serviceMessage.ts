type ServiceMessageHandler = (data: any) => void

/** 分派同源 iframe postMessage 服务事件；忽略空载荷、非字符串事件与原型链键 */
export const dispatchServiceMessage = (
  data: unknown,
  handlers: Record<string, ServiceMessageHandler>,
): void => {
  if (!data || typeof data !== 'object') return
  const event = (data as { event?: unknown }).event
  if (typeof event !== 'string' || !Object.prototype.hasOwnProperty.call(handlers, event)) {
    return
  }
  const handler = handlers[event]
  if (typeof handler === 'function') {
    handler(data)
  }
}
