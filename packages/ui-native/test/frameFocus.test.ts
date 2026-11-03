// Post-merge review of #1279: with the inner ring removed and the frame border red at 1px focused or not, tabbing into an
// errored field changed nothing on screen. Focus must differ from "unfocused" in every state, including the error state.
import { describe, expect, it } from 'bun:test'
import { frameFocus } from '../src/patterns/frameFocus'

const CALM = { rest: '$color6', focus: '$color9' }
const WEB = true
const NATIVE = false
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

describe('frameFocus', () => {
  it('with an error, focus changes the border and adds a ring (the focused look differs from the unfocused look)', () => {
    const idle = frameFocus(true, false, CALM)
    const focused = frameFocus(true, true, CALM)
    expect(same(idle, focused)).toBe(false)
    expect(focused.borderColor).not.toBe(idle.borderColor)
    expect(focused.ring).toEqual({ outlineWidth: 2, outlineStyle: 'solid', outlineColor: '$red9' })
    expect(idle.ring).toEqual({})
  })

  it('an errored field stays red whether or not it is focused', () => {
    expect(frameFocus(true, false, CALM).borderColor).toBe('$red9')
    expect(frameFocus(true, true, CALM).borderColor).toBe('$red10')
  })

  it('without an error, focus uses the calm focus colour and no ring, as before', () => {
    expect(frameFocus(false, false, CALM)).toEqual({ borderColor: '$color6', overlay: false, ring: {} })
    expect(frameFocus(false, true, CALM)).toEqual({ borderColor: '$color9', overlay: false, ring: {} })
  })

  it('the calm colours are the caller\'s, so each input keeps its own', () => {
    expect(frameFocus(false, true, { rest: '$color5', focus: '$color8' }).borderColor).toBe('$color8')
  })

  it('native, error and focused: a second $red10 ring (overlay) and no outline; web keeps the 2px outline and no overlay', () => {
    expect(frameFocus(true, true, CALM, NATIVE)).toEqual({ borderColor: '$red10', overlay: true, ring: {} })
    expect(frameFocus(true, true, CALM, WEB)).toEqual({ borderColor: '$red10', overlay: false, ring: { outlineWidth: 2, outlineStyle: 'solid', outlineColor: '$red9' } })
  })

  it('only the native errored+focused state draws the overlay, and it takes no layout (no width or margin fields)', () => {
    for (const web of [WEB, NATIVE]) {
      expect(frameFocus(true, false, CALM, web).overlay).toBe(false)
      expect(frameFocus(false, true, CALM, web).overlay).toBe(false)
      expect(frameFocus(false, false, CALM, web).overlay).toBe(false)
    }
    expect(Object.keys(frameFocus(true, true, CALM, NATIVE)).sort()).toEqual(['borderColor', 'overlay', 'ring'])
  })

  it('the calm states are 1px with no margin on both platforms', () => {
    for (const web of [WEB, NATIVE]) {
      expect(frameFocus(false, true, CALM, web)).toEqual({ borderColor: '$color9', overlay: false, ring: {} })
      expect(frameFocus(true, false, CALM, web)).toEqual({ borderColor: '$red9', overlay: false, ring: {} })
    }
  })

  it('both inputs draw the native ring from frame.overlay, and the ring view is absolute, offset -2 and pointer-transparent', async () => {
    const { readFileSync } = await import('node:fs')
    for (const f of ['PasswordInput', 'FloatingLabelInput']) {
      const src = readFileSync(new URL(`../src/patterns/${f}.tsx`, import.meta.url), 'utf8')
      expect(src).toContain('{frame.overlay && <FocusRing radius={')
      expect(src).toContain('borderWidth={1}')
    }
    const ring = readFileSync(new URL('../src/patterns/FocusRing.tsx', import.meta.url), 'utf8')
    expect(ring).toMatch(/pointerEvents="none" accessible=\{false\} importantForAccessibility="no" position="absolute" top=\{-2\} left=\{-2\} right=\{-2\} bottom=\{-2\}/)
    expect(ring).toContain('borderColor="$red10"')
    expect(readFileSync(new URL('../src/patterns/PasswordInput.tsx', import.meta.url), 'utf8')).toContain('<FocusRing radius={8} />')
    expect(readFileSync(new URL('../src/patterns/FloatingLabelInput.tsx', import.meta.url), 'utf8')).toContain('<FocusRing radius={10} />')
  })
})
