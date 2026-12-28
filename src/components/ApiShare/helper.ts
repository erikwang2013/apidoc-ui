import type { ApiMenuItem } from '/@/api/apidocApi/types'

/** UIC-1 菜单子节点不带 appKey，分享提交需要据此推导 appKeys */
export const attachAppKey = (tree: ApiMenuItem[], appKey: string): ApiMenuItem[] =>
  (tree || []).map((item) => {
    const node: ApiMenuItem = { ...item, appKey }
    if (item.children) {
      node.children = attachAppKey(item.children, appKey)
    }
    return node
  })

/** 根据勾选的菜单节点收集涉及的 appKey（保持首次出现顺序） */
export const collectShareAppKeys = (tree: any[], checkedKeys: string[]): string[] => {
  const keys = new Set(checkedKeys || [])
  const appKeys: string[] = []
  const walk = (nodes: any[]) => {
    for (const item of nodes || []) {
      if (
        item &&
        item.appKey &&
        item.menuKey &&
        keys.has(item.menuKey) &&
        !appKeys.includes(item.appKey)
      ) {
        appKeys.push(item.appKey)
      }
      if (item && item.children && item.children.length) {
        walk(item.children)
      }
    }
  }
  walk(tree)
  return appKeys
}
