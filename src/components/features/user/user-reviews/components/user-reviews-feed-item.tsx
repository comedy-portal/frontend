import Link from 'next/link'

import { DescriptionBlock } from '@/components/ui/description-block'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { Rating } from '@/components/ui/rating'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { formatDate } from '@/utils/helpers/dates'
import { buildContentUrl } from '@/utils/helpers/urls'
import { ReviewEntity } from '@/utils/types/review'

import { UserReviewsFeedItemControls } from './user-reviews-feed-item-controls'

type UserReviewsFeedItemProps = {
    review: ReviewEntity
    isMyReview: boolean
}

export const UserReviewsFeedItem = ({ review, isMyReview }: UserReviewsFeedItemProps) => {
    const author = getAuthorDisplayNameForContent(review.content)
    const contentUrl = buildContentUrl(review.content.type, review.content.id)

    return (
        <article className="relative space-y-4 rounded-lg bg-white p-4">
            <div className="flex flex-row-reverse items-center justify-between">
                <div className="absolute top-4 right-4 flex items-center gap-x-4 rounded-bl-lg bg-white pb-1 pl-1 md:static md:top-auto md:right-auto">
                    {isMyReview ? (
                        <div className="hidden md:block">
                            <UserReviewsFeedItemControls id={review.id} contentId={review.content.id} />
                        </div>
                    ) : null}
                    <Rating value={review.mark} isHighlight className="size-12" />
                </div>

                <div className="flex w-full flex-col gap-4 md:flex-row md:items-center">
                    <Link href={contentUrl}>
                        <ImageWithFallback
                            src={review.content.contentImages[0]?.url ?? ''}
                            alt={review.content.name}
                            width={76}
                            height={48}
                            className="aspect-video w-full rounded-lg align-top md:h-12 md:w-auto"
                        />
                    </Link>

                    <div className="flex min-w-0 flex-col">
                        {author ? (
                            <Link href={author.url} className="text-sm text-gray-500 hover:text-gray-950">
                                {author.name}
                            </Link>
                        ) : null}
                        <Link href={contentUrl} className="line-clamp-2 max-h-12 font-semibold" target="_blank">
                            {review.content.name}
                            {review.content.year ? ` (${review.content.year})` : null}
                        </Link>
                    </div>
                </div>
            </div>

            {review.text ? (
                <div className="text-sm">
                    <DescriptionBlock text={review.text} limit={500} />
                </div>
            ) : null}

            <div className="flex items-center justify-between gap-x-4">
                <time dateTime={review.createdAt} className="text-gray-500">
                    {formatDate(review.createdAt)}
                </time>

                {isMyReview ? (
                    <div className="block md:hidden">
                        <UserReviewsFeedItemControls id={review.id} contentId={review.content.id} />
                    </div>
                ) : null}
            </div>
        </article>
    )
}
