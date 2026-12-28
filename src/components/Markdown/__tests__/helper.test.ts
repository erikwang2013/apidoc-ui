import { describe, expect, it } from 'vitest'
import { handleNavTree } from '../helper'

describe('handleNavTree', () => {
  it('builds h2/h3 tree', () => {
    const tree = handleNavTree('## A\n### A1\n## B\n')

    expect(tree.map((item) => item.title)).toEqual(['A', 'B'])
    expect(tree[0].children?.map((item) => item.title)).toEqual(['A1'])
  })

  it('keeps an orphan h3 without crashing', () => {
    const tree = handleNavTree('### Sub\n## Main\n')

    expect(tree.map((item) => item.title)).toEqual(['Sub', 'Main'])
  })
})
