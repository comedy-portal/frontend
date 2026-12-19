import ScrollContainer from 'react-indiana-drag-scroll'

import { ContentBlockSkeleton } from '@/components/features/common/content-block/content-block-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 5

export const LandingContentFeedSkeleton = () => {
    return (
        <Skeleton>
            <ScrollContainer className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-x-auto">
                {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                    <ContentBlockSkeleton key={`landing-content-feed-item-skeleton-${i}`} />
                ))}
            </ScrollContainer>
        </Skeleton>
    )
}
