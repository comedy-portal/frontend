import { TextSkeleton } from '@/components/ui/text-skeleton'

type ParagraphsSkeletonProps = {
    linesQty: number[]
}

// Paragraphs of plain text: one number of lines per paragraph, the last line of each is shorter
export const ParagraphsSkeleton = ({ linesQty }: ParagraphsSkeletonProps) => {
    return (
        <div className="space-y-3">
            {linesQty.map((qty, paragraphIndex) => (
                <div key={`paragraphs-skeleton-${paragraphIndex}`}>
                    {Array.from({ length: qty }).map((_, lineIndex) => (
                        <TextSkeleton
                            key={`paragraphs-skeleton-${paragraphIndex}-${lineIndex}`}
                            className={lineIndex === qty - 1 ? 'w-2/3' : 'w-full'}
                        />
                    ))}
                </div>
            ))}
        </div>
    )
}
