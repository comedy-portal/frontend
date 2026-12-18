import { TextSkeleton } from '@/components/ui/text-skeleton'

const LINKS_QTY = 2

export const LinksBlockSkeleton = () => {
    return (
        <div className="space-y-4">
            <TextSkeleton className="w-32" />
            <div className="space-y-2">
                {Array.from({ length: LINKS_QTY }).map((_, index) => (
                    <div key={`links-block-skeleton-${index}`} className="h-6 w-36 rounded-lg bg-gray-200" />
                ))}
            </div>
        </div>
    )
}
