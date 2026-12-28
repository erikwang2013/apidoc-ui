import { describe, expect, it } from 'vitest'
import { mergeGlobalParams } from '../helper'

const feConfig = { HTTP: { ENCODEURICOMPONENT: false } } as any

describe('mergeGlobalParams', () => {
  it('adds missing global params without overriding existing values', () => {
    const json: any = { header: { 'X-All': 'keep' }, query: {}, body: { token: 'own' } }
    const globalParams: any = {
      header: [{ name: 'X-All', value: 'g', appKey: 'all' }],
      query: [{ name: 'q1', value: 'v', appKey: 'app1' }],
      body: [{ name: 'token', value: 'g', appKey: 'app1' }],
    }

    mergeGlobalParams(json, globalParams, feConfig, 'app1')

    expect(json.header['X-All']).toBe('keep')
    expect(json.query.q1).toBe('v')
    expect(json.body.token).toBe('own')
  })

  it('appends global body params to FormData without duplicating existing fields', () => {
    const form = new FormData()
    form.append('token', 'own')
    const json: any = { header: {}, query: {}, body: form }
    const globalParams: any = {
      header: [],
      query: [],
      body: [
        { name: 'token', value: 'g', appKey: 'app1' },
        { name: 'lang', value: 'zh', appKey: 'all' },
        { name: 'other', value: 'x', appKey: 'app2' },
      ],
    }

    mergeGlobalParams(json, globalParams, feConfig, 'app1')

    expect(form.get('token')).toBe('own')
    expect(form.get('lang')).toBe('zh')
    expect(form.has('other')).toBe(false)
  })
})
