'use client'

import { useState } from 'react'

import classNames from 'classnames'
import { DicesIcon } from 'lucide-react'

import Link from 'next/link'

import { ContentBlockAuthor } from '@/components/features/common/content-block/components/content-block-author'
import { ContentBlockMeta } from '@/components/features/common/content-block/components/content-block-meta'
import { ContentBlockRatings } from '@/components/features/common/content-block/components/content-block-ratings'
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
    // `card` is a wide card of a page, `plain` is a column without its own background for a dialog
    variant?: 'card' | 'plain'
}

export const RandomPick = ({ params, emptyText, variant = 'card' }: RandomPickProps) => {
    const toast = useToast()

    const [nextContent, setNextContent] = useState<ContentEntity | null>(null)
    const [hasMore, setHasMore] = useState(true)

    const { data: firstContent, error } = contentAPI.useGetRandomContentQuery(params)
    const [getRandomContent, { isFetching }] = contentAPI.useLazyGetRandomContentQuery()

    const content = nextContent ?? firstContent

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
    const isCard = variant === 'card'
    const avgRating = content.rating?.avgRating ?? 0

    return (
        <article
            className={classNames(
                'relative flex flex-col gap-4',
                isCard ? 'rounded-lg bg-white p-4 md:flex-row md:gap-6 lg:gap-8 lg:p-6' : null,
            )}
        >
            <div className={classNames('absolute', isCard ? 'top-4 right-4 md:hidden' : 'top-0 right-0')}>
                <ContentBlockRatings avgRating={avgRating} isOverlay />
            </div>

            <Link href={contentUrl} className={classNames('shrink-0', isCard ? 'md:w-1/2' : null)} target="_blank">
                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={640}
                    height={360}
                    className="aspect-video h-auto w-full rounded-lg object-cover align-top"
                />
            </Link>

            <div className="flex min-w-0 grow flex-col gap-y-4">
                <div className="flex items-start justify-between gap-x-4">
                    <div className="flex min-w-0 flex-col">
                        {author ? <ContentBlockAuthor author={author} /> : null}

                        <Link
                            href={contentUrl}
                            title={content.name}
                            className={classNames(
                                'line-clamp-1 text-lg font-semibold',
                                isCard ? 'lg:line-clamp-2 lg:text-2xl' : null,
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

                <ContentBlockMeta type={content.type} year={content.year} duration={content.duration} />

                {/* The height is fixed, so the buttons stay in place when the next pick has a shorter text */}
                <p
                    className={classNames(
                        'line-clamp-4 h-20 text-sm text-gray-700',
                        isCard ? 'lg:line-clamp-6 lg:h-30' : null,
                    )}
                >
                    {content.metaInfo?.description}
                </p>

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
