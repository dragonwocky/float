type Rect = { top: number; bottom: number };

// the edge of a popup that touches its anchor: the top of one below it, the bottom of one above
const edge = (popup: Rect, anchor: Rect) =>
  popup.top + popup.bottom >= anchor.top + anchor.bottom ? "top" : "bottom";

// marks which side of its anchor a popup is on, data-side="bottom" or "top", so it slides in
// from its anchor. a ResizeObserver runs once it's laid out and before it's painted, unlike
// its toggle event
const markSide = (popup: HTMLElement, anchor: () => Element | undefined) =>
  new ResizeObserver(() => {
    const $anchor = anchor();
    if ($anchor && popup.offsetWidth)
      popup.dataset.side =
        edge(popup.getBoundingClientRect(), $anchor.getBoundingClientRect()) === "top"
          ? "bottom"
          : "top";
  }).observe(popup);

export { edge, markSide };
