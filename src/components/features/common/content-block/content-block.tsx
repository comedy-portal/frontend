import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { ContentType } from '@/utils/enums/common'
import { buildContentUrl } from '@/utils/helpers/urls'

import { ContentBlockBookmark } from './components/content-block-bookmark'
import { ContentBlockDate } from './components/content-block-date'
import { ContentBlockDuration } from './components/content-block-duration'
import { ContentBlockRatings } from './components/content-block-ratings'
import { ContentBlockType } from './components/content-block-type'

type ContentBlockProps = {
    id: number
    name: string
    type: ContentType
    year: number
    duration: number | null
    avgRating: number
    myRating?: number
    imageUrl?: string
    author?: {
        name: string
        url: string
    }
    isInWatchlist: boolean
    isAuth: boolean
    // Workaround: the bookmark is hidden on the content list pages, where it broke the feed
    hasWatchlistControl?: boolean
}

export const ContentBlock = ({
    id,
    name,
    type,
    year,
    duration,
    avgRating,
    myRating,
    imageUrl,
    author,
    isInWatchlist,
    isAuth,
    hasWatchlistControl,
}: ContentBlockProps) => {
    const contentUrl = buildContentUrl(type, id)

    return (
        <div className="relative flex h-full flex-col gap-y-4 rounded-lg bg-white p-4">
            <Link href={contentUrl} target="_blank">
                <div className="absolute top-4 right-4">
                    <ContentBlockRatings avgRating={avgRating} myRating={myRating} isOverlay />
                </div>

                <ImageWithFallback
                    src={imageUrl ?? ''}
                    alt={name}
                    width={254}
                    height={160}
                    className="aspect-video h-auto w-full rounded-lg align-top"
                />
            </Link>

            <div className="flex flex-col">
                {author ? (
                    <Link href={author.url} className="text-sm text-gray-500 hover:text-gray-950">
                        {author.name}
                    </Link>
                ) : null}

                <Link href={contentUrl} title={name} className="line-clamp-1 max-h-6 font-bold" target="_blank">
                    {name}
                </Link>
            </div>

            <div className="mt-auto flex items-center justify-between gap-x-4">
                <div className="flex items-center gap-x-2">
                    <div className="flex items-center gap-x-1">
                        <ContentBlockType type={type} />
                        <ContentBlockDate type={type} year={year} />
                    </div>

                    {duration ? <ContentBlockDuration duration={duration} /> : null}
                </div>

                {hasWatchlistControl ? (
                    <ContentBlockBookmark name={name} contentId={id} isAuth={isAuth} isInWatchlist={isInWatchlist} />
                ) : null}
            </div>
        </div>
    )
}
