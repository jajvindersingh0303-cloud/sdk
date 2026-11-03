import { View } from 'tamagui'

// Native errored+focused: the second 1px $red10 ring that frameFocus asks for (`overlay`). Absolute offsets are measured
// from inside the frame's 1px border, so -2 puts this ring on the pixel just outside it. Pointer-transparent, no layout.
// Hidden from assistive tech: it only repeats the focus the field already announces.
// `radius` is the frame's own corner radius plus 1 (the ring is 1px further out), so the two curves stay concentric.
export function FocusRing({ radius }: { radius: number }) {
  return <View pointerEvents="none" accessible={false} importantForAccessibility="no" position="absolute" top={-2} left={-2} right={-2} bottom={-2} borderWidth={1} borderColor="$red10" borderRadius={radius} />
}
