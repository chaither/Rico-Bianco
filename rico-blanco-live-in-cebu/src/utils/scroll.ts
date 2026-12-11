/**
 * Smoothly scrolls to an element matching the given CSS selector.
 */
export function scrollToSelector(
  selector: string,
  block: ScrollLogicalPosition = 'start',
): boolean {
  const target = document.querySelector(selector);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block });
  return true;
}
