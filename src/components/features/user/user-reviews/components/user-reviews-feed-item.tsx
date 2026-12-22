import Link from 'next/link'

import { ReviewComplaintButton } from '@/components/features/common/review-complaint-button'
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
    canComplain: boolean
}

export const UserReviewsFeedItem = ({ review, isMyReview, canComplain }: UserReviewsFeedItemProps) => {
    const author = getAuthorDisplayNameForContent(review.content)
    const contentUrl = buildContentUrl(review.content.type, review.content.id)

    return (
        <article className="space-y-4 rounded-lg bg-white p-4">
            <div className="flex items-center gap-x-3 md:gap-x-4">
                {/* The cover and the mark are as high as the two lines of text between them */}
                <Link href={contentUrl} className="shrink-0">
                    <ImageWithFallback
                        src={review.content.contentImages[0]?.url ?? ''}
                        alt={review.content.name}
                        width={78}
                        height={44}
                        className="aspect-video h-11 w-auto rounded-md object-cover"
                    />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col items-start">
                    {author ? (
                        <Link
                            href={author.url}
                            className="line-clamp-1 text-sm break-all text-gray-500 hover:text-gray-950"
                        >
                            {author.name}
                        </Link>
                    ) : null}
                    <Link href={contentUrl} className="line-clamp-1 max-h-6 font-semibold break-all" target="_blank">
                        {review.content.name}
                        {review.content.year ? ` (${review.content.year})` : null}
                    </Link>
                </div>

                {isMyReview ? (
                    <div className="hidden shrink-0 md:block">
                        <UserReviewsFeedItemControls id={review.id} contentId={review.content.id} />
                    </div>
                ) : null}
                <Rating value={review.mark} isHighlight className="size-11 shrink-0" />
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
                    <div className="md:hidden">
                        <UserReviewsFeedItemControls id={review.id} contentId={review.content.id} />
                    </div>
                ) : null}
                {canComplain ? <ReviewComplaintButton reviewId={review.id} /> : null}
            </div>
        </article>
    )
}
