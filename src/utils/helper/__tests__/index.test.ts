import { describe, expect, it } from 'vitest'
import {
  checkStringRules,
  getObjectValueByKey,
  replaceAppConfigKeys,
  replaceStringByParam,
  safeDecodeURIComponent,
  textToHtml,
} from '../index'

describe('helper/index', () => {
  it('returns undefined instead of throwing when traversing missing or primitive values', () => {
    const obj = { a: { b: 1 }, empty: null, text: 'x' }

    expect(getObjectValueByKey('a.b', obj)).toBe(1)
    expect(getObjectValueByKey('empty.b', obj)).toBeUndefined()
    expect(getObjectValueByKey('text.length', obj)).toBeUndefined()
    expect(getObjectValueByKey('a', null as any)).toBeUndefined()
    expect(getObjectValueByKey('', obj)).toBe(obj)
  })

  it('escapes $ replacement patterns in string params', () => {
    const result = replaceStringByParam('Hello ${form.name}', { name: "A$&B$'C" })
    expect(result).toBe("Hello A$&B$'C")
  })

  it('escapes $ replacement patterns in app config values', () => {
    const app = { path: '/a', nodes: [{ ns: 'Foo$&Bar' }] } as any
    expect(replaceAppConfigKeys(app, '${app[0].ns}/X')).toBe('Foo$&Bar/X')
  })

  it('keeps line breaks when escaping plain text', () => {
    expect(textToHtml('a\nb\r\nc')).toBe('a<br>b<br>c')
    expect(textToHtml('<img src=x onerror=alert(1)>')).toBe(
      '&lt;img&nbsp;src=x&nbsp;onerror=alert(1)&gt;',
    )
  })

  it('decodes URI components without throwing on malformed input', () => {
    expect(safeDecodeURIComponent('A%20B')).toBe('A B')
    expect(safeDecodeURIComponent('100%')).toBe('100%')
    expect(safeDecodeURIComponent(null)).toBe('')
    expect(safeDecodeURIComponent(undefined)).toBe('')
  })

  it('coerces non-string text and blocks prototype-chain keys', () => {
    expect(textToHtml(123 as any)).toBe('123')
    expect(textToHtml({ toString: () => '<x>' } as any)).toBe('&lt;x&gt;')
    const obj = { a: { b: 1 } }
    expect(getObjectValueByKey('__proto__', obj)).toBeUndefined()
    expect(getObjectValueByKey('constructor', obj)).toBeUndefined()
    expect(getObjectValueByKey('a.constructor', obj)).toBeUndefined()
    expect(getObjectValueByKey('a.prototype', obj)).toBeUndefined()
  })

  it('fails closed on invalid validation regex without throwing', () => {
    expect(checkStringRules('123', [{ pattern: '^\\d+$', message: 'num' }] as any)).toBe('')
    expect(checkStringRules('abc', [{ pattern: '[', message: 'bad' }] as any)).toBe('bad')
    expect(checkStringRules('', [{ required: true, message: 'req' }] as any)).toBe('req')
  })
})
