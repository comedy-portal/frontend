import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { Medal } from '@/components/ui/medal'
import { Rating } from '@/components/ui/rating'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { buildContentUrl } from '@/utils/helpers/urls'
import { ContentEntity } from '@/utils/types/content'

type LandingTopWinnersCardProps = {
    content: ContentEntity
    place: number
}

// On phones it is a row like a review in the profile, from `sm` a card with the medal and the rating over the image
export const LandingTopWinnersCard = ({ content, place }: LandingTopWinnersCardProps) => {
    const author = getAuthorDisplayNameForContent(content)

    return (
        <Link
            href={buildContentUrl(content.type, content.id)}
            className="group relative flex h-full items-center gap-x-2 overflow-hidden rounded-lg bg-white p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950 sm:flex-col sm:items-stretch sm:p-0"
        >
            <div className="h-11 w-8 shrink-0 sm:absolute sm:top-3 sm:left-3 sm:z-10 sm:size-auto">
                <div className="origin-top-left scale-75 sm:scale-100">
                    <Medal place={place} />
                </div>
            </div>

            <ImageWithFallback
                src={content.contentImages[0]?.url ?? ''}
                alt={content.name}
                width={640}
                height={360}
                className="aspect-video h-11 w-auto shrink-0 rounded-md object-cover sm:h-auto sm:w-full sm:rounded-none"
            />

            <div className="min-w-0 flex-1 sm:p-4 sm:pt-3">
                {author ? <div className="line-clamp-1 text-sm break-all text-gray-500">{author.name}</div> : null}
                <div className="line-clamp-1 font-semibold break-all text-gray-700 group-hover:text-gray-950">
                    {content.name}
                </div>

                {content.metaInfo?.description ? (
                    <p className="mt-2 hidden text-sm lg:line-clamp-3">{content.metaInfo.description}</p>
                ) : null}
            </div>

            <Rating
                value={content.rating?.avgRating ?? 0}
                className="size-11 shrink-0 sm:absolute sm:top-2 sm:right-2 sm:size-10"
            />
        </Link>
    )
}
