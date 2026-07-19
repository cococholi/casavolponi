'use client'

import { ImageGallery } from './image-gallery'

export function WatchDetailGallery({
  images,
  alt,
  productId,
}: {
  images: string[]
  alt: string
  productId: string
}) {
  return (
    <ImageGallery
      images={images}
      alt={alt}
      variant="detail"
      productId={productId}
    />
  )
}
