import { BackLinkSkeleton } from '@/components/ui/back-link-skeleton'
import { LinksBlockSkeleton } from '@/components/ui/links-block-skeleton'
import { RatingBarSkeleton } from '@/components/ui/rating-bar/rating-bar-skeleton'
import { SectionSkeleton } from '@/components/ui/section-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

import { ContentReviewsFeedSkeleton } from './components/content-reviews/content-reviews-feed-skeleton'
import { ContentUserDataSkeleton } from './components/content-user-data-skeleton'

const DESCRIPTION_LINES_QTY = 4

export const ContentSkeleton = () => {
    return (
        <Skeleton className="wrapper space-y-12 pt-12 pb-24">
            <BackLinkSkeleton />

            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_--spacing(75)] lg:grid-rows-[auto_1fr] lg:gap-y-12 xl:grid-cols-[minmax(0,1fr)_--spacing(92)]">
                <div className="aspect-video w-full rounded-lg bg-gray-200" />

                <div className="flex min-w-0 flex-col gap-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                    <TextSkeleton size="4xl" className="w-3/4" />

                    <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-1">
                        <div className="flex min-w-0 flex-col gap-y-6">
                            <RatingBarSkeleton variant="page" />
                            <ContentUserDataSkeleton />
                        </div>

                        <div className="flex min-w-0 flex-col gap-y-6">
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                                <SectionSkeleton />
                                <SectionSkeleton />
                                <SectionSkeleton />
                                <SectionSkeleton />
                            </div>

                            <LinksBlockSkeleton />
                            <div className="h-12 rounded-lg bg-gray-200" />
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex min-w-0 flex-col gap-y-12 lg:col-start-1 lg:row-start-2 lg:mt-0">
                    <div className="space-y-6">
                        <TextSkeleton size="2xl" className="w-40" />
                        <div>
                            {Array.from({ length: DESCRIPTION_LINES_QTY }).map((_, index) => (
                                <TextSkeleton
                                    key={`content-skeleton-description-${index}`}
                                    className={index === DESCRIPTION_LINES_QTY - 1 ? 'w-2/3' : 'w-full'}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <TextSkeleton size="2xl" className="w-36" />
                        <ContentReviewsFeedSkeleton />
                    </div>
                </div>
            </div>
        </Skeleton>
    )
}
