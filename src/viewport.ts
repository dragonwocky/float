// ios zooms in on a focused field whose text is under 16px; capped there alone, as it still lets
// people pinch to zoom, and android wouldn't. only ios supports touch-callout
const $viewport = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
if (
  $viewport
  && CSS.supports("-webkit-touch-callout", "none")
  && !$viewport.content.includes("maximum-scale")
)
  $viewport.content += ", maximum-scale=1";
