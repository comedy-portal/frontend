import { TextSkeleton } from '@/components/ui/text-skeleton'

// A side section of an entity page: a bold caption and a short line under it
export const SectionSkeleton = () => {
    return (
        <div className="space-y-2">
            <TextSkeleton className="w-28" />
            <TextSkeleton className="w-44 max-w-full" />
        </div>
    )
}
