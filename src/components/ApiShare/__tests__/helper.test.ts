import { describe, expect, it } from 'vitest'
import { attachAppKey, collectShareAppKeys } from '../helper'

describe('ApiShare helper', () => {
  it('attaches appKey to every menu node', () => {
    const tree = [
      {
        menuKey: 'c1',
        title: 'C',
        children: [{ menuKey: 'a1', title: 'A', url: '/x' }],
      },
    ]

    const tagged = attachAppKey(tree as any, 'default')

    expect(tagged[0].appKey).toBe('default')
    expect(tagged[0].children?.[0].appKey).toBe('default')
  })

  it('collects app keys for checked menu nodes across nested apps', () => {
    const tree = [
      {
        key: 'default',
        appKey: 'default',
        children: attachAppKey(
          [
            {
              menuKey: 'c1',
              title: 'C',
              children: [{ menuKey: 'a1', title: 'A', url: '/x' }],
            },
          ] as any,
          'default',
        ),
      },
      {
        key: 'other',
        appKey: 'other',
        children: attachAppKey([{ menuKey: 'b1', title: 'B', url: '/y' }] as any, 'other'),
      },
    ]

    expect(collectShareAppKeys(tree, ['a1'])).toEqual(['default'])
    expect(collectShareAppKeys(tree, ['a1', 'b1'])).toEqual(['default', 'other'])
    expect(collectShareAppKeys(tree, [])).toEqual([])
  })
})
