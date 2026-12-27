import Link from 'next/link'

import { ReviewComplaintButton } from '@/components/features/common/review-complaint-button'
import { ReviewOwnMenu } from '@/components/features/common/review-own-menu'
import { DescriptionBlock } from '@/components/ui/description-block'
import { Rating } from '@/components/ui/rating'
import { formatDate } from '@/utils/helpers/dates'
import { buildUserUrl } from '@/utils/helpers/urls'

type ContentReviewsFeedItemProps = {
    id: number
    contentId: number
    text: string | null
    mark: number
    username: string
    displayName: string
    createdAt: string
    isAuth: boolean
    isMyReview: boolean
}

export const ContentReviewsFeedItem = ({
    id,
    contentId,
    text,
    mark,
    username,
    displayName,
    createdAt,
    isAuth,
    isMyReview,
}: ContentReviewsFeedItemProps) => {
    return (
        <article className="space-y-4 rounded-lg bg-white p-6">
            <div className="flex items-center gap-x-4">
                <Rating value={mark} isHighlight className="size-11 shrink-0" />
                <div className="flex min-w-0 flex-col">
                    <Link
                        href={buildUserUrl(username)}
                        className="line-clamp-1 max-h-6 font-semibold text-gray-700 hover:text-gray-950"
                    >
                        {displayName}
                    </Link>
                    <time dateTime={createdAt} className="text-sm text-gray-500">
                        {formatDate(createdAt)}
                    </time>
                </div>
            </div>

            {text ? (
                <div className="text-sm text-gray-700">
                    <DescriptionBlock text={text} limit={500} />
                </div>
            ) : null}

            <div className="flex justify-end">
                {isMyReview ? (
                    <ReviewOwnMenu id={id} contentId={contentId} />
                ) : (
                    <ReviewComplaintButton reviewId={id} isAuth={isAuth} />
                )}
            </div>
        </article>
    )
}
