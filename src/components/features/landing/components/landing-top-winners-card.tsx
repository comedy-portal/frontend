import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { Medal } from '@/components/ui/medal'
import { Rating } from '@/components/ui/rating'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { pluralizeRu } from '@/utils/helpers/plural'
import { buildContentUrl } from '@/utils/helpers/urls'
import { ContentEntity } from '@/utils/types/content'

type LandingTopWinnersCardProps = {
    content: ContentEntity
    place: number
}

// A compact row on phones, so all three winners fit the screen, and a card with the image on top from `sm`
export const LandingTopWinnersCard = ({ content, place }: LandingTopWinnersCardProps) => {
    const avgRating = content.rating?.avgRating ?? 0
    const reviewsCount = content.rating?.reviewsCount ?? 0

    return (
        <Link
            href={buildContentUrl(content.type, content.id)}
            className="group relative flex h-full overflow-hidden rounded-lg bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950 sm:flex-col"
        >
            <div className="absolute top-2 left-2 z-10 origin-top-left scale-75 sm:top-3 sm:left-3 sm:scale-100">
                <Medal place={place} />
            </div>

            <div className="absolute top-2 right-2 z-10 hidden sm:block">
                <Rating value={avgRating} />
            </div>

            <div className="w-36 shrink-0 sm:w-auto">
                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={640}
                    height={360}
                    className="aspect-video h-full w-full object-cover align-top sm:h-auto"
                />
            </div>

            <div className="flex min-w-0 grow flex-col p-3 sm:p-4 sm:pt-3">
                <span className="line-clamp-1 text-sm text-gray-500">
                    {getAuthorDisplayNameForContent(content)?.name}
                </span>
                <span className="line-clamp-1 font-semibold text-gray-700 group-hover:text-gray-950">
                    {content.name}
                </span>

                {content.metaInfo?.description ? (
                    <p className="mt-2 hidden text-sm lg:line-clamp-3">{content.metaInfo.description}</p>
                ) : null}

                <span className="mt-1 text-sm text-gray-500 sm:mt-auto sm:pt-3">
                    <span className="font-semibold text-gray-950 sm:hidden">{avgRating} · </span>
                    {reviewsCount}&nbsp;{pluralizeRu(reviewsCount, ['оценка', 'оценки', 'оценок'])}
                </span>
            </div>
        </Link>
    )
}
