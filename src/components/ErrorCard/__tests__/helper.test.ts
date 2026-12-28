import { describe, expect, it } from 'vitest'
import { buildErrorIframeUrl } from '../helper'

const errorOf = (config: any, response: any = { status: 500 }, message = 'Request failed') =>
  ({ config, response, message } as any)

describe('buildErrorIframeUrl', () => {
  it('keeps the legacy post params behavior', () => {
    const url = buildErrorIframeUrl(
      errorOf(
        {
          method: 'post',
          baseURL: 'https://api.example.com/',
          url: 'apidoc/error',
          data: '{"a":"1"}',
        },
        { status: 500 },
      ),
    )
    expect(url).toBe('https://api.example.com/apidoc/error?a=1')
  })

  it('does not throw on invalid JSON or drop baseURL when missing', () => {
    expect(
      buildErrorIframeUrl(
        errorOf({ method: 'post', baseURL: 'https://api.example.com', url: '/err', data: '{bad' }),
      ),
    ).toBe('https://api.example.com/err')
    expect(buildErrorIframeUrl(errorOf({ method: 'get', url: '/prev' }))).toBe('/prev')
  })

  it('blocks non-http(s) iframe URLs', () => {
    expect(buildErrorIframeUrl(errorOf({ method: 'get', url: 'javascript:alert(1)' }))).toBe('')
    expect(
      buildErrorIframeUrl(errorOf({ method: 'get', url: 'data:text/html,<script>1</script>' })),
    ).toBe('')
  })

  it('builds URL for network errors without a response and reuses existing query strings', () => {
    const networkError = {
      config: { method: 'get', baseURL: 'https://api.example.com/', url: 'err' },
      message: 'Network Error',
    } as any
    expect(buildErrorIframeUrl(networkError)).toBe('https://api.example.com/err')
    expect(
      buildErrorIframeUrl(
        errorOf({
          method: 'post',
          url: 'https://api.example.com/err?x=0',
          data: '{"a":"1","b":"2"}',
        }),
      ),
    ).toBe('https://api.example.com/err?x=0&a=1&b=2')
    expect(buildErrorIframeUrl(errorOf({ method: 'get', url: '/err' }, { status: 404 }))).toBe('')
  })
})
