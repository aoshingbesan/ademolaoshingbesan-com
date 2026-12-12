import { getImageProps } from "next/image";

// Responsive, compressed images through Next's image optimizer (/_next/image),
// for plain <img> tags. Uploads can be huge (one Playground image is 7,680 px
// wide); this serves each screen a right-sized WebP/AVIF instead.
//
// `sizes` says how wide the image shows, e.g. "(max-width: 960px) 100vw, 60vw".
// SVGs, GIFs (may be animated) and data URLs are passed through untouched.
export function responsive(src: string | undefined, sizes: string, quality = 75) {
  if (!src || src.startsWith("data:") || /\.(svg|gif)(\?|$)/i.test(src)) return { src };
  const { props } = getImageProps({ src, alt: "", fill: true, sizes, quality });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}
