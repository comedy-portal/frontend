import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { AuthorLink } from '@/utils/helpers/authors'
import { buildContentUrl } from '@/utils/helpers/urls'
import { ContentListItem } from '@/utils/types/content'

import { ContentBlockAuthor } from './components/content-block-author'
import { ContentBlockBookmark } from './components/content-block-bookmark'
import { ContentBlockMeta } from './components/content-block-meta'
import { ContentBlockRatings } from './components/content-block-ratings'

type ContentBlockProps = {
    content: ContentListItem
    position?: number
    author?: AuthorLink
    isAuth: boolean
    shouldOpenInNewTab?: boolean
}

export const ContentBlock = ({ content, position, author, isAuth, shouldOpenInNewTab }: ContentBlockProps) => {
    const contentUrl = buildContentUrl(content.type, content.id)
    const title = position ? `${position}. ${content.name}` : content.name

    return (
        <div className="relative flex h-full flex-col rounded-lg bg-white">
            <Link href={contentUrl} target={shouldOpenInNewTab ? '_blank' : undefined}>
                <div className="absolute top-2 right-2">
                    <ContentBlockRatings
                        avgRating={content.rating?.avgRating ?? 0}
                        myRating={content.reviews?.[0]?.mark}
                        isOverlay
                    />
                </div>

                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={300}
                    height={169}
                    className="aspect-video h-auto w-full rounded-t-lg align-top"
                />
            </Link>

            <div className="flex grow flex-col gap-y-3 p-4 pt-3">
                <div className="flex flex-col">
                    {author ? <ContentBlockAuthor author={author} shouldOpenInNewTab={shouldOpenInNewTab} /> : null}

                    <Link
                        href={contentUrl}
                        title={title}
                        className="line-clamp-1 max-h-6 font-semibold text-gray-700 hover:text-gray-950"
                        target={shouldOpenInNewTab ? '_blank' : undefined}
                    >
                        {title}
                    </Link>
                </div>

                <div className="mt-auto flex items-center justify-between gap-x-4">
                    {/* The category and the year narrow the list they are clicked in, so they open in the same tab */}
                    <ContentBlockMeta type={content.type} year={content.year} duration={content.duration} />

                    <ContentBlockBookmark
                        contentId={content.id}
                        isAuth={isAuth}
                        isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                    />
                </div>
            </div>
        </div>
    )
}
