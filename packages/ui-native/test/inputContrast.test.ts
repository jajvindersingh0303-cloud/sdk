// OTFDA-1108 (follow-up to #1285): the error line and FloatingLabelInput's calm focus border meet the contrast bars the Step 0
// frames measured, and the native focus ring is invisible to assistive tech. Source pins: the unit tests do not render.
import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'

const read = (f: string) => readFileSync(new URL(`../src/patterns/${f}`, import.meta.url), 'utf8')

describe('error text uses $red11 (4.5:1 on light and dark)', () => {
  it('PasswordInput draws its error line in $red11', () => {
    expect(read('PasswordInput.tsx')).toContain('<SizableText size="$2" color="$red11">{error}</SizableText>')
  })
  it('FloatingLabelInput draws its error line in $red11', () => {
    expect(read('FloatingLabelInput.tsx')).toContain('<SizableText size="$2" color="$red11">{error}</SizableText>')
  })
  it('neither input still draws the error line in $red9 or $red10', () => {
    expect(read('PasswordInput.tsx')).not.toContain('color="$red9">{error}')
    expect(read('FloatingLabelInput.tsx')).not.toContain('color="$red10">{error}')
  })
})

describe('FloatingLabelInput errored label', () => {
  it('draws the floating label in $red11 while errored (small uppercase text, 4.38:1 on light with $red10)', () => {
    const src = read('FloatingLabelInput.tsx')
    expect(src).toContain("color={error ? '$red11' : '$color11'}")
    expect(src).not.toContain("color={error ? '$red10'")
  })
})

describe('FloatingLabelInput calm focus', () => {
  it('focuses on $color9 (4.11:1 on light), not $color8 (2.73:1)', () => {
    const src = read('FloatingLabelInput.tsx')
    expect(src).toContain("{ rest: '$color5', focus: '$color9' }")
    expect(src).not.toContain("focus: '$color8'")
  })
})

describe('FocusRing is hidden from assistive tech', () => {
  it('is not accessible and is not important for accessibility', () => {
    const src = read('FocusRing.tsx')
    expect(src).toContain('accessible={false}')
    expect(src).toContain('importantForAccessibility="no"')
  })
})
