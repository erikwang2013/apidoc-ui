import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadVoLteResourceList } from '../loadScript'

const originalDocument = (globalThis as any).document

const stubDocument = (failAt?: string) => {
  const urls: string[] = []
  const appendChild = (script: any) => {
    urls.push(script.src)
    if (script.src === failAt) {
      script.onerror()
    } else {
      script.onload()
    }
  }
  ;(globalThis as any).document = {
    createElement: vi.fn(() => ({})),
    body: { appendChild },
    head: { appendChild },
    getElementsByTagName: () => [{ appendChild }],
  }
  return urls
}

afterEach(() => {
  if (originalDocument === undefined) {
    delete (globalThis as any).document
  } else {
    ;(globalThis as any).document = originalDocument
  }
  vi.restoreAllMocks()
})

describe('loadVoLteResourceList', () => {
  it('loads scripts sequentially and resolves an empty object', async () => {
    const urls = stubDocument()

    await expect(loadVoLteResourceList(['a.js', 'b.js'])).resolves.toEqual({})
    expect(urls).toEqual(['a.js', 'b.js'])
  })

  it('rejects when a script fails to load', async () => {
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})
    stubDocument('b.js')

    await expect(loadVoLteResourceList(['a.js', 'b.js'])).rejects.toThrow(
      'Load script from b.js failed',
    )
    expect(errorLog).toHaveBeenCalled()
  }, 1000)
})
