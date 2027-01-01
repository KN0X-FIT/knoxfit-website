import type { ImgHTMLAttributes } from 'react';

type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Keep real URLs in prerendered HTML and let the browser schedule offscreen images.
export function LazyImage(props: LazyImageProps) {
  return <img loading="lazy" decoding="async" {...props} />;
}
