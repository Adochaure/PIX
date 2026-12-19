// Feedback is optional. A browser blocking vibration must never interrupt an action.
export function haptic(kind: "select" | "success") {
  try {
    navigator.vibrate?.(kind === "success" ? 24 : 10);
  } catch {
    // The control still shows its visual confirmation.
  }
}
