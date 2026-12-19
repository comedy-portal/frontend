import ScrollContainer from 'react-indiana-drag-scroll'

import { ComedianBlockSkeleton } from '@/components/features/common/comedian-block/comedian-block-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 6

export const LandingComediansFeedSkeleton = () => {
    return (
        <Skeleton>
            <ScrollContainer className="grid auto-cols-[minmax(230px,1fr)] grid-flow-col gap-4">
                {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                    <ComedianBlockSkeleton key={`landing-comedians-feed-item-skeleton-${i}`} />
                ))}
            </ScrollContainer>
        </Skeleton>
    )
}
