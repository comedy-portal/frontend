'use client'

import { useState } from 'react'

import classNames from 'classnames'

import Image, { ImageProps } from 'next/image'

import { ImageStub } from '@/components/ui/image-stub'

const BLUR_DATA_URL =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mO8eftuPQAIOAMS40NHBQAAAABJRU5ErkJggg=='

// A new `src` resets the error state through the key
export const ImageWithFallback = (imageProps: ImageProps) => {
    return <ImageWithFallbackImage key={`image-${String(imageProps.src)}`} {...imageProps} />
}

const ImageWithFallbackImage = ({ src, alt, className, ...imageProps }: ImageProps) => {
    const [hasError, setHasError] = useState(false)

    const handleError = () => {
        setHasError(true)
    }

    if (hasError || !src) {
        return (
            <div className={classNames('flex aspect-square items-center justify-center bg-gray-200', className)}>
                <ImageStub className="w-1/5 text-gray-300" />
            </div>
        )
    }

    return (
        <Image
            {...imageProps}
            src={src}
            alt={alt}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className={className}
            onError={handleError}
        />
    )
}
