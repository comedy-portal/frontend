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
    // Workaround: the bookmark is hidden on the content list pages, where it broke the feed
    hasWatchlistControl?: boolean
}

export const ContentBlock = ({ content, position, author, isAuth, hasWatchlistControl }: ContentBlockProps) => {
    const contentUrl = buildContentUrl(content.type, content.id)
    const title = position ? `${position}. ${content.name}` : content.name

    return (
        <div className="relative flex h-full flex-col gap-y-4 rounded-lg bg-white p-4">
            <Link href={contentUrl} target="_blank">
                <div className="absolute top-4 right-4">
                    <ContentBlockRatings
                        avgRating={content.rating?.avgRating ?? 0}
                        myRating={content.reviews?.[0]?.mark}
                        isOverlay
                    />
                </div>

                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={254}
                    height={160}
                    className="aspect-video h-auto w-full rounded-lg align-top"
                />
            </Link>

            <div className="flex flex-col">
                {author ? <ContentBlockAuthor author={author} /> : null}

                <Link href={contentUrl} title={title} className="line-clamp-1 max-h-6 font-bold" target="_blank">
                    {title}
                </Link>
            </div>

            <div className="mt-auto flex items-center justify-between gap-x-4">
                <ContentBlockMeta type={content.type} year={content.year} duration={content.duration} />

                {hasWatchlistControl ? (
                    <ContentBlockBookmark
                        name={content.name}
                        contentId={content.id}
                        isAuth={isAuth}
                        isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                    />
                ) : null}
            </div>
        </div>
    )
}
