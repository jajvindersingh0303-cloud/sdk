// The border and focus ring of a bordered input frame (PasswordInput, FloatingLabelInput). The inner input draws no ring
// of its own, so the frame must show focus. With an error the border is already red, so focus has to look different
// from "unfocused, errored":
//  - web: a darker red border plus a 2px outline ring (outline takes no layout);
//  - native: no outline, and $red9 to $red10 is only 1.13:1, so a second 1px $red10 ring (`overlay`) is drawn 1px outside
//    the frame by an absolute, pointer-transparent view: a 2px $red10 edge in all, with the frame's border width, margin and
//    padding unchanged, so nothing inside or around it moves (FloatingLabelInput's frame has a fixed height).
export type FrameFocus = {
  borderColor: string
  /** Native only: draw the outer ring view (1px $red10, offset -1) around the frame. */
  overlay: boolean
  ring: { outlineWidth: number; outlineStyle: 'solid'; outlineColor: string } | Record<string, never>
}

export function frameFocus(hasError: boolean, focused: boolean, calm: { rest: string; focus: string }, isWeb = true): FrameFocus {
  if (hasError) {
    if (!focused) return { borderColor: '$red9', overlay: false, ring: {} }
    return isWeb
      ? { borderColor: '$red10', overlay: false, ring: { outlineWidth: 2, outlineStyle: 'solid', outlineColor: '$red9' } }
      : { borderColor: '$red10', overlay: true, ring: {} }
  }
  return { borderColor: focused ? calm.focus : calm.rest, overlay: false, ring: {} }
}
