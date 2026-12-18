import { TextSkeleton } from '@/components/ui/text-skeleton'

export const VenuesBlockSkeleton = () => {
    return (
        <div className="flex flex-col gap-y-2">
            <div className="aspect-square w-full rounded-lg bg-gray-200" />
            <div>
                <TextSkeleton className="w-1/3" />
                <TextSkeleton className="w-3/4" />
            </div>
        </div>
    )
}
