import { ContentBlockRowSkeleton } from '@/components/features/common/content-block/content-block-row-skeleton'
import { BackLinkSkeleton } from '@/components/ui/back-link-skeleton'
import { LinksBlockSkeleton } from '@/components/ui/links-block-skeleton'
import { SectionSkeleton } from '@/components/ui/section-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const CONTENT_QTY = 3
const DESCRIPTION_LINES_QTY = 3

// The page of a comedian or a group
export const AuthorPageSkeleton = () => {
    return (
        <Skeleton className="wrapper space-y-12 pt-12 pb-24">
            <BackLinkSkeleton />

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <div className="flex-1 space-y-6">
                        <TextSkeleton size="2xl" className="w-40 lg:hidden" />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-3">
                            {Array.from({ length: CONTENT_QTY }).map((_, index) => (
                                <ContentBlockRowSkeleton key={`author-page-skeleton-content-${index}`} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 flex-col gap-y-12 sm:flex-row sm:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <div className="aspect-square w-full rounded-lg bg-gray-200 sm:size-60 md:size-75 lg:size-auto" />

                    <div className="flex min-w-0 flex-col gap-y-6 sm:flex-1">
                        <div className="space-y-6">
                            <TextSkeleton size="4xl" className="w-3/4" />
                            <div>
                                {Array.from({ length: DESCRIPTION_LINES_QTY }).map((_, index) => (
                                    <TextSkeleton
                                        key={`author-page-skeleton-description-${index}`}
                                        className={index === DESCRIPTION_LINES_QTY - 1 ? 'w-1/2' : 'w-full'}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="h-12 rounded-lg bg-gray-200" />
                        <SectionSkeleton />
                        <LinksBlockSkeleton />
                    </div>
                </div>
            </div>
        </Skeleton>
    )
}
