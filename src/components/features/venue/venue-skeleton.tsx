import { BackLinkSkeleton } from '@/components/ui/back-link-skeleton'
import { SectionSkeleton } from '@/components/ui/section-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const NOTE_LINES_QTY = 5

export const VenueSkeleton = () => {
    return (
        <Skeleton className="wrapper space-y-12 pt-12 pb-24">
            <BackLinkSkeleton />

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <div className="aspect-video w-full rounded-lg bg-gray-200 md:size-75 lg:size-auto" />
                </div>

                <div className="flex shrink-0 flex-col gap-y-12 md:flex-row md:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <div className="aspect-square w-full rounded-lg bg-gray-200 md:size-75 lg:size-auto" />

                    <div className="flex flex-col gap-y-6 md:flex-1">
                        <TextSkeleton size="4xl" className="w-3/4" />
                        <SectionSkeleton />
                        <SectionSkeleton />
                        <div>
                            {Array.from({ length: NOTE_LINES_QTY }).map((_, index) => (
                                <TextSkeleton
                                    key={`venue-skeleton-note-${index}`}
                                    size="sm"
                                    className={index === NOTE_LINES_QTY - 1 ? 'w-1/2' : 'w-full'}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Skeleton>
    )
}
