import { describe, expect, it } from 'vitest'
import { handleQueryParams } from '../helper'

describe('handleQueryParams', () => {
  it('keeps parent prefixes when flattening nested objects and arrays', () => {
    const rows: any = [
      {
        name: 'user',
        type: 'object',
        children: [
          { name: 'age', type: 'int' },
          {
            name: 'roles',
            type: 'array',
            children: [{ name: 'code', type: 'string' }],
          },
        ],
      },
      {
        name: 'items',
        type: 'array',
        children: [{ name: 'sku', type: 'string' }],
      },
      { name: 'plain', type: 'string' },
    ]

    const result = handleQueryParams(rows)

    expect(result.map((item: any) => item.name)).toEqual([
      'user[age]',
      'user[roles][0][code]',
      'items[0][sku]',
      'plain',
    ])
  })
})
