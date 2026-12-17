import classNames from 'classnames'

import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { ContentType } from '@/utils/enums/common'
import { buildContentUrl } from '@/utils/helpers/urls'

import { ContentBlockBookmark } from './components/content-block-bookmark'
import { ContentBlockDate } from './components/content-block-date'
import { ContentBlockDuration } from './components/content-block-duration'
import { ContentBlockRatings } from './components/content-block-ratings'
import { ContentBlockType } from './components/content-block-type'

type ContentBlockRowProps = {
    id: number
    name: string
    description?: string | null
    type: ContentType
    year: number
    duration: number | null
    avgRating: number
    myRating?: number
    imageUrl?: string
    position?: number
    author?: {
        name: string
        url: string
    }
    isInWatchlist: boolean
    isAuth: boolean
}

export const ContentBlockRow = ({
    id,
    name,
    description,
    type,
    year,
    duration,
    avgRating,
    myRating,
    imageUrl,
    position,
    author,
    isInWatchlist,
    isAuth,
}: ContentBlockRowProps) => {
    const contentUrl = buildContentUrl(type, id)

    return (
        <div className="relative flex flex-col gap-4 rounded-lg bg-white p-4 lg:flex-row">
            <div className="absolute top-4 right-4 lg:hidden">
                <ContentBlockRatings avgRating={avgRating} myRating={myRating} isOverlay />
            </div>

            <Link href={contentUrl} className="shrink-0" target="_blank">
                <ImageWithFallback
                    src={imageUrl ?? ''}
                    alt={name}
                    width={288}
                    height={180}
                    className="aspect-video h-auto w-full rounded-lg align-top lg:h-45 lg:w-[288px]"
                />
            </Link>

            <div
                className={classNames(
                    'flex flex-col gap-y-4 rounded-tl-none rounded-tr-none rounded-br-lg rounded-bl-lg',
                    'lg:grow lg:justify-between lg:gap-y-0 lg:rounded-tl-none lg:rounded-tr-lg lg:rounded-br-lg lg:rounded-bl-none',
                )}
            >
                <div className="flex flex-col gap-y-2">
                    <div className="flex justify-between">
                        <div className="flex flex-col">
                            {author ? (
                                <Link href={author.url} className="text-sm text-gray-500 hover:text-gray-950">
                                    {author.name}
                                </Link>
                            ) : null}

                            <Link
                                href={contentUrl}
                                title={name}
                                className="line-clamp-1 text-base font-bold lg:text-lg"
                                target="_blank"
                            >
                                {position ? `${position}. ${name}` : name}
                            </Link>
                        </div>

                        <div className="hidden lg:block">
                            <ContentBlockRatings avgRating={avgRating} myRating={myRating} />
                        </div>
                    </div>

                    {description ? <div className="line-clamp-4 h-20 text-sm">{description}</div> : null}
                </div>

                <div className="flex items-center justify-between gap-x-4">
                    <div className="flex items-center gap-x-2">
                        <div className="flex items-center gap-x-1">
                            <ContentBlockType type={type} />
                            <ContentBlockDate type={type} year={year} />
                        </div>
                        {duration ? <ContentBlockDuration duration={duration} /> : null}
                    </div>

                    <ContentBlockBookmark name={name} contentId={id} isAuth={isAuth} isInWatchlist={isInWatchlist} />
                </div>
            </div>
        </div>
    )
}
