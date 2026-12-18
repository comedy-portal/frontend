import classNames from 'classnames'

import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { AuthorLink } from '@/utils/helpers/authors'
import { buildContentUrl } from '@/utils/helpers/urls'
import { ContentListItem } from '@/utils/types/content'

import { ContentBlockAuthor } from './components/content-block-author'
import { ContentBlockBookmark } from './components/content-block-bookmark'
import { ContentBlockMeta } from './components/content-block-meta'
import { ContentBlockRatings } from './components/content-block-ratings'

type ContentBlockRowProps = {
    content: ContentListItem
    position?: number
    author?: AuthorLink
    isAuth: boolean
}

export const ContentBlockRow = ({ content, position, author, isAuth }: ContentBlockRowProps) => {
    const contentUrl = buildContentUrl(content.type, content.id)
    const myRating = content.reviews?.[0]?.mark
    const description = content.metaInfo?.description

    return (
        <div className="relative flex flex-col gap-4 rounded-lg bg-white p-4 lg:flex-row">
            <div className="absolute top-4 right-4 lg:hidden">
                <ContentBlockRatings avgRating={content.rating?.avgRating ?? 0} myRating={myRating} isOverlay />
            </div>

            <Link href={contentUrl} className="shrink-0" target="_blank">
                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={288}
                    height={180}
                    className="aspect-video h-auto w-full rounded-lg align-top lg:h-45 lg:w-[288px]"
                />
            </Link>

            <div
                className={classNames(
                    'flex flex-col gap-y-4 rounded-tl-none rounded-tr-none rounded-br-lg rounded-bl-lg',
                    'lg:grow lg:justify-between lg:gap-y-0 lg:rounded-tl-none lg:rounded-tr-lg lg:rounded-br-lg lg:rounded-bl-none',
                )}
            >
                <div className="flex flex-col gap-y-2">
                    <div className="flex justify-between">
                        <div className="flex flex-col">
                            {author ? <ContentBlockAuthor author={author} /> : null}

                            <Link
                                href={contentUrl}
                                title={content.name}
                                className="line-clamp-1 text-base font-bold lg:text-lg"
                                target="_blank"
                            >
                                {position ? `${position}. ${content.name}` : content.name}
                            </Link>
                        </div>

                        <div className="hidden lg:block">
                            <ContentBlockRatings avgRating={content.rating?.avgRating ?? 0} myRating={myRating} />
                        </div>
                    </div>

                    {description ? <div className="line-clamp-4 h-20 text-sm">{description}</div> : null}
                </div>

                <div className="flex items-center justify-between gap-x-4">
                    <ContentBlockMeta type={content.type} year={content.year} duration={content.duration} />

                    <ContentBlockBookmark
                        name={content.name}
                        contentId={content.id}
                        isAuth={isAuth}
                        isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                    />
                </div>
            </div>
        </div>
    )
}
