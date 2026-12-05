type Rect = { top: number; bottom: number };

// the edge of a popup that touches its anchor: the top of one below it, the bottom of one above
const edge = (popup: Rect, anchor: Rect) =>
  popup.top + popup.bottom >= anchor.top + anchor.bottom ? "top" : "bottom";

// pops a popup down from its anchor, or up when it's flipped above it. a ResizeObserver runs
// once it's laid out and before it's painted, unlike its toggle event
const popFrom = (popup: HTMLElement, anchor: () => Element | undefined) =>
  new ResizeObserver(() => {
    const $anchor = anchor();
    if ($anchor && popup.offsetWidth)
      popup.style.transformOrigin = edge(
        popup.getBoundingClientRect(),
        $anchor.getBoundingClientRect(),
      );
  }).observe(popup);

export { edge, popFrom };
