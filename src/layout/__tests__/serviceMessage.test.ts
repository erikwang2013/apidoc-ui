import { describe, expect, it, vi } from 'vitest'
import { dispatchServiceMessage } from '../serviceMessage'

describe('dispatchServiceMessage', () => {
  it('ignores non-object payloads and inherited event names', () => {
    const openTab = vi.fn()
    const inherited = vi.fn()
    const handlers = Object.create({
      toString: inherited,
      constructor: inherited,
    }) as Record<string, (data: any) => void>
    handlers.openTab = openTab

    dispatchServiceMessage(null, handlers)
    dispatchServiceMessage('openTab', handlers)
    dispatchServiceMessage({ event: 'toString' }, handlers)
    dispatchServiceMessage({ event: 'constructor' }, handlers)
    dispatchServiceMessage({ event: '__proto__' }, handlers)
    dispatchServiceMessage({ event: 'missing' }, handlers)

    expect(openTab).not.toHaveBeenCalled()
    expect(inherited).not.toHaveBeenCalled()
  })

  it('calls an own handler with the message payload', () => {
    const openTab = vi.fn()
    const data = { event: 'openTab', params: { url: 'https://example.com' } }

    dispatchServiceMessage(data, { openTab })

    expect(openTab).toHaveBeenCalledWith(data)
  })
})
