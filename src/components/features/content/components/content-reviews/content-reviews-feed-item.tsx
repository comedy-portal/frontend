import Link from 'next/link'

import { ReviewComplaintButton } from '@/components/features/common/review-complaint-button'
import { ReviewOwnControls } from '@/components/features/common/review-own-controls'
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
    createdAt: string
    isMyReview: boolean
    canComplain: boolean
}

export const ContentReviewsFeedItem = ({
    id,
    contentId,
    text,
    mark,
    username,
    createdAt,
    isMyReview,
    canComplain,
}: ContentReviewsFeedItemProps) => {
    return (
        <article className="space-y-4 rounded-lg bg-white p-6">
            <div className="flex items-center gap-x-4">
                <Rating value={mark} isHighlight className="size-11 shrink-0" />
                <div className="flex min-w-0 flex-col">
                    <Link href={buildUserUrl(username)} className="line-clamp-1 max-h-6 font-semibold" target="_blank">
                        {username}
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

            {isMyReview ? <ReviewOwnControls id={id} contentId={contentId} /> : null}
            {canComplain ? <ReviewComplaintButton reviewId={id} /> : null}
        </article>
    )
}
