'use client'

import { useState } from 'react'

import { skipToken } from '@reduxjs/toolkit/query'
import classNames from 'classnames'
import { DicesIcon } from 'lucide-react'

import Link from 'next/link'

import { ContentBlockAuthor } from '@/components/features/common/content-block/components/content-block-author'
import { ContentBlockMeta } from '@/components/features/common/content-block/components/content-block-meta'
import { ContentBlockRatings } from '@/components/features/common/content-block/components/content-block-ratings'
import { ContentCover } from '@/components/features/common/content-cover/content-cover'
import { useToast } from '@/components/providers/toast-provider'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { Button } from '@/components/ui/forms/button'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { messages } from '@/messages'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { buildContentUrl } from '@/utils/helpers/urls'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { GetRandomContentParams } from '@/utils/redux/services/content/content.types'
import { ContentEntity } from '@/utils/types/content'

import { RandomPickSkeleton } from './random-pick-skeleton'

type RandomPickProps = {
    params: GetRandomContentParams
    // Shown when no content fits the params
    emptyText: string
    // `card` is a wide card of a page that plays the video, `plain` is a column without its own background for a dialog
    variant?: 'card' | 'plain'
}

export const RandomPick = ({ params, emptyText, variant = 'card' }: RandomPickProps) => {
    const toast = useToast()

    const [nextContent, setNextContent] = useState<ContentEntity | null>(null)
    const [hasMore, setHasMore] = useState(true)

    const { data: firstContent, error } = contentAPI.useGetRandomContentQuery(params)
    const [getRandomContent, { isFetching }] = contentAPI.useLazyGetRandomContentQuery()

    const content = nextContent ?? firstContent
    const isCard = variant === 'card'

    const { currentData: playback } = contentAPI.useGetContentPlaybackQuery(content && isCard ? content.id : skipToken)

    const handleShowNextPick = async () => {
        try {
            setNextContent(await getRandomContent({ ...params, exclude_id: content?.id }).unwrap())
        } catch (error) {
            if (isNotFoundError(error)) {
                setHasMore(false)
                return
            }

            console.error('Failed to get random content', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    if (!content && error) {
        return isNotFoundError(error) ? <EmptyMessage>{emptyText}</EmptyMessage> : <CommonError />
    }

    if (!content) {
        return <RandomPickSkeleton variant={variant} />
    }

    const author = getAuthorDisplayNameForContent(content)
    const contentUrl = buildContentUrl(content.type, content.id)
    const image = content.contentImages[0]?.url ?? ''
    const avgRating = content.rating?.avgRating ?? 0

    return (
        <article
            className={classNames(
                'flex flex-col',
                isCard ? 'rounded-lg bg-white md:flex-row md:gap-6 md:p-4 lg:gap-8 lg:p-6' : 'gap-y-3',
            )}
        >
            {isCard ? (
                <div className="shrink-0 md:w-1/2">
                    {/* The key stops the video of the previous pick */}
                    <ContentCover
                        key={`random-pick-cover-${content.id}`}
                        name={content.name}
                        image={image}
                        playback={playback}
                        className="rounded-t-lg md:rounded-lg"
                    >
                        <div className="absolute top-2 right-2 md:hidden">
                            <ContentBlockRatings avgRating={avgRating} isOverlay />
                        </div>
                    </ContentCover>
                </div>
            ) : (
                <Link href={contentUrl} className="relative" target="_blank">
                    <ImageWithFallback
                        src={image}
                        alt={content.name}
                        width={640}
                        height={360}
                        className="aspect-video h-auto w-full rounded-lg object-cover align-top"
                    />
                    <div className="absolute top-2 right-2">
                        <ContentBlockRatings avgRating={avgRating} isOverlay />
                    </div>
                </Link>
            )}

            <div className={classNames('flex min-w-0 grow flex-col gap-y-4', isCard ? 'p-4 pt-3 md:p-0' : null)}>
                <div className="flex flex-col gap-y-3">
                    <div className="flex flex-col gap-y-2">
                        <div className="flex items-start justify-between gap-x-4">
                            <div className="flex min-w-0 flex-col">
                                {author ? <ContentBlockAuthor author={author} /> : null}

                                <Link
                                    href={contentUrl}
                                    title={content.name}
                                    className={classNames(
                                        'line-clamp-1 text-lg font-semibold text-gray-700 hover:text-gray-950',
                                        isCard ? 'lg:text-2xl xl:line-clamp-2' : null,
                                    )}
                                    target="_blank"
                                >
                                    {content.name}
                                </Link>
                            </div>

                            {isCard ? (
                                <div className="hidden md:block">
                                    <ContentBlockRatings avgRating={avgRating} />
                                </div>
                            ) : null}
                        </div>

                        {/* The height is fixed, so the buttons stay in place when the next pick has a shorter text */}
                        <p
                            className={classNames(
                                'line-clamp-4 h-20 text-sm',
                                isCard ? 'lg:line-clamp-6 lg:h-30' : null,
                            )}
                        >
                            {content.metaInfo?.description}
                        </p>
                    </div>

                    <ContentBlockMeta type={content.type} year={content.year} duration={content.duration} />
                </div>

                <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                    <Link
                        href={contentUrl}
                        className="flex h-10 items-center justify-center rounded-lg bg-gray-700 px-6 text-sm font-semibold text-white hover:bg-gray-950"
                        target="_blank"
                    >
                        Подробнее
                    </Link>
                    <Button
                        variant="outline"
                        isLoading={isFetching}
                        disabled={!hasMore}
                        className="inline-flex items-center justify-center gap-x-2"
                        onClick={handleShowNextPick}
                    >
                        {isFetching ? null : <DicesIcon size={16} className="shrink-0" aria-hidden />}
                        {hasMore ? 'Ещё вариант' : 'Больше нет'}
                    </Button>
                </div>
            </div>
        </article>
    )
}

// The API answers 404 when nothing (or nothing else) fits
const isNotFoundError = (error: unknown): boolean => {
    return typeof error === 'object' && error !== null && 'status' in error && error.status === 404
}
