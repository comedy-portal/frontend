import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const BLOCKS_QTY = 4
// The descriptions take four lines on a phone and two from `sm`
const BLOCK_LINE_CLASSES = ['w-full', 'w-full sm:w-1/2', 'w-full sm:hidden', 'w-1/2 sm:hidden']

export const SettingsSkeleton = () => {
    return (
        <Skeleton className="flex flex-col gap-y-8">
            <div className="flex flex-col gap-y-8">
                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <TextSkeleton size="sm" className="w-10" />
                    <div className="h-10 rounded-lg bg-gray-200" />
                    <div>
                        <TextSkeleton size="xs" />
                        <TextSkeleton size="xs" className="w-1/2" />
                    </div>
                </div>

                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <TextSkeleton size="sm" className="w-8" />
                    <div className="h-10 rounded-lg bg-gray-200" />
                    <TextSkeleton size="xs" className="w-60" />
                </div>

                <div className="flex flex-col gap-y-2">
                    <TextSkeleton size="sm" className="w-16" />
                    {/* Five rows of the `text-sm` textarea with its padding and border */}
                    <div className="h-31.5 rounded-lg bg-gray-200" />
                </div>

                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <TextSkeleton size="sm" className="w-20" />
                    <div className="flex gap-x-2">
                        <div className="h-10 flex-1 rounded-lg bg-gray-200" />
                        <div className="w-10 shrink-0" />
                    </div>
                </div>

                <div className="flex flex-col gap-y-2">
                    <TextSkeleton size="sm" className="w-20" />
                    <TextSkeleton size="sm" className="w-72" />
                </div>

                <div className="h-10 w-full rounded-lg bg-gray-200 sm:w-48" />
            </div>

            <div>
                {Array.from({ length: BLOCKS_QTY }).map((_, blockIndex) => (
                    <div
                        key={`settings-skeleton-block-${blockIndex}`}
                        className="flex flex-col gap-y-4 border-t border-gray-200 py-8 last:border-b"
                    >
                        <div className="flex items-center justify-between">
                            <TextSkeleton size="lg" className="w-40" />
                            <TextSkeleton size="sm" className="w-24" />
                        </div>
                        <div>
                            {BLOCK_LINE_CLASSES.map((lineClassName, lineIndex) => (
                                <TextSkeleton
                                    key={`settings-skeleton-block-${blockIndex}-${lineIndex}`}
                                    size="sm"
                                    className={lineClassName}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Skeleton>
    )
}
