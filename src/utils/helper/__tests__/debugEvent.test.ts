import { describe, expect, it, vi } from 'vitest'
import { handleRequestEvent } from '../debugEvent'
import type { ApiDetailEventItem } from '/@/api/apidocApi/types'

vi.mock('/@/utils/http/axios', () => ({
  default: () => Promise.reject({ message: 'boom' }),
}))

const baseConfig = () => ({
  params: { existing: '1' },
  headers: {},
  data: { bodyKey: 'v' },
})

describe('handleRequestEvent', () => {
  it('ignores inherited prototype event names', async () => {
    const eventList = [
      { event: 'toString', key: 'a', value: '1' },
      { event: 'constructor', key: 'b', value: '2' },
      { event: 'setQuery', key: 'q', value: '3' },
    ] as unknown as ApiDetailEventItem[]

    const result = await handleRequestEvent(eventList, baseConfig())

    expect(result.list).toHaveLength(1)
    expect(result.list[0]).toMatchObject({ event: 'setQuery', status: 'success', value: '3' })
    expect(result.config.params).toMatchObject({ q: '3' })
  })

  it('reports the event that failed when prior entries are unknown', async () => {
    const eventList = [
      { event: 'toString', key: 'a', value: '1' },
      { event: 'setHeader', key: '', value: 'x' },
    ] as unknown as ApiDetailEventItem[]

    const result = await handleRequestEvent(eventList, baseConfig())

    expect(result.status).toBe('error')
    expect(result.list).toHaveLength(1)
    expect(result.list[0]).toMatchObject({ status: 'error', event: 'setHeader' })
  })

  it('supports non-string event values and params paths', async () => {
    const eventList = [
      { event: 'setQuery', key: 'obj', value: { a: 1 } },
      { event: 'setQuery', key: 'copy', value: 'params.existing' },
    ] as unknown as ApiDetailEventItem[]

    const result = await handleRequestEvent(eventList, baseConfig())

    expect(result.status).toBe('success')
    expect(result.config.params.obj).toEqual({ a: 1 })
    expect(result.config.params.copy).toBe('1')
  })

  it('turns non-string rejection reasons into a renderable message', async () => {
    const eventList = [
      { event: 'ajax', url: 'https://example.com/hook', value: { a: 1 } },
    ] as unknown as ApiDetailEventItem[]

    const result = await handleRequestEvent(eventList, baseConfig())

    expect(result.status).toBe('error')
    expect(result.list[0]).toMatchObject({ event: 'ajax', status: 'error', message: 'boom' })
  })
})
