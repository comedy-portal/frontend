import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { Rating } from '@/components/ui/rating'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { formatDate } from '@/utils/helpers/dates'
import { buildContentReviewsUrl, buildContentUrl, buildUserUrl } from '@/utils/helpers/urls'
import { getUserDisplayName } from '@/utils/helpers/users'
import { ReviewEntity } from '@/utils/types/review'

type LandingReviewsFeedItemProps = {
    review: ReviewEntity
}

export const LandingReviewsFeedItem = ({ review }: LandingReviewsFeedItemProps) => {
    const author = getAuthorDisplayNameForContent(review.content)
    const contentUrl = buildContentUrl(review.content.type, review.content.id)
    // The text leads to the reviews of the content, where this one is among the others
    const reviewsUrl = buildContentReviewsUrl(review.content.type, review.content.id)

    return (
        <article className="flex h-full flex-col gap-y-4 rounded-lg bg-white p-4">
            <div className="flex items-center gap-x-3">
                <Rating value={review.mark} isHighlight className="size-11 shrink-0" />
                <div className="flex min-w-0 flex-col">
                    <Link
                        href={buildUserUrl(review.user.username)}
                        className="line-clamp-1 max-h-6 font-semibold text-gray-700 hover:text-gray-950"
                    >
                        {getUserDisplayName(review.user)}
                    </Link>
                    <time dateTime={review.createdAt} className="text-sm text-gray-500">
                        {formatDate(review.createdAt)}
                    </time>
                </div>
            </div>

            <Link href={reviewsUrl} className="flex-1 text-sm text-gray-700 hover:text-gray-950">
                <p className="line-clamp-5 whitespace-pre-line">{review.text}</p>
            </Link>

            <Link
                href={contentUrl}
                className="group flex items-center gap-x-3 rounded-lg border border-gray-200 bg-gray-50 p-2 transition-colors hover:border-gray-300 hover:bg-gray-100"
            >
                <ImageWithFallback
                    src={review.content.contentImages[0]?.url ?? ''}
                    alt={review.content.name}
                    width={71}
                    height={40}
                    className="aspect-video h-10 w-auto shrink-0 rounded-md object-cover"
                />
                <div className="min-w-0 text-sm">
                    {author ? <div className="line-clamp-1 break-all text-gray-500">{author.name}</div> : null}
                    <div className="line-clamp-1 font-semibold break-all text-gray-700 group-hover:text-gray-950">
                        {review.content.name}
                        {review.content.year ? ` (${review.content.year})` : null}
                    </div>
                </div>
            </Link>
        </article>
    )
}
