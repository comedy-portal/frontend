import { TextSkeleton } from '@/components/ui/text-skeleton'

type SectionSkeletonProps = {
    linesQty?: number
}

// A side section of an entity page: a bold caption and a few short lines under it
export const SectionSkeleton = ({ linesQty = 1 }: SectionSkeletonProps) => {
    return (
        <div className="space-y-2">
            <TextSkeleton className="w-28" />
            {Array.from({ length: linesQty }).map((_, index) => (
                <TextSkeleton key={`section-skeleton-line-${index}`} className="w-44" />
            ))}
        </div>
    )
}
