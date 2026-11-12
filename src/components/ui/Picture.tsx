import type { ImgHTMLAttributes } from 'react'

interface PictureProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  /** Layout width hint for the AVIF renditions (640w and 1280w). */
  sizes?: string
}

/**
 * AVIF first, JPEG as the fallback. Gallery photos have 640 and 1280 wide
 * renditions next to the original (see public/media). Other paths fall back
 * to the JPEG alone.
 */
export default function Picture({ src, alt, sizes = '100vw', ...imgProps }: PictureProps) {
  const hasAvif = /^\/media\/gallery-\d+\.jpg$/.test(src)
  const jpgBase = src.replace(/\.jpg$/, '')
  return (
    <picture>
      {hasAvif && (
        <source
          type="image/avif"
          srcSet={`${jpgBase}-640.avif 640w, ${jpgBase}-1280.avif 1280w`}
          sizes={sizes}
        />
      )}
      <img src={src} alt={alt} {...imgProps} />
    </picture>
  )
}
