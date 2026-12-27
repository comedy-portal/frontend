import Link from 'next/link'

import { ContentBlockBookmark } from '@/components/features/common/content-block/components/content-block-bookmark'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { getAuthorsDisplayNamesForContent } from '@/utils/helpers/authors'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { getTimeAgo } from '@/utils/helpers/dates'
import { buildContentUrl } from '@/utils/helpers/urls'
import { NotificationContent } from '@/utils/types/notifications'

import { NotificationsFeedItemAuthors } from './notifications-feed-item-authors'

type NotificationsFeedItemProps = {
    content: NotificationContent
    createdAt: string
    isNew: boolean
}

export const NotificationsFeedItem = ({ content, createdAt, isNew }: NotificationsFeedItemProps) => {
    const authors = getAuthorsDisplayNamesForContent(content)
    const contentUrl = buildContentUrl(content.type, content.id)

    return (
        <article className="flex gap-x-3 rounded-lg bg-white p-4 sm:gap-x-4">
            <Link href={contentUrl} className="shrink-0">
                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={144}
                    height={80}
                    className="h-20 w-28 rounded-lg object-cover sm:w-36"
                />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-y-2">
                <div className="flex flex-col items-start">
                    <Link
                        href={contentUrl}
                        title={content.name}
                        className="flex max-w-full items-center gap-x-2 text-gray-700 hover:text-gray-950"
                    >
                        <span className="flex min-w-0 font-semibold">
                            <span className="line-clamp-1 break-all">{content.name}</span>
                            <span className="shrink-0">&nbsp;({content.year})</span>
                        </span>
                        {isNew ? (
                            <span className="size-2 shrink-0 rounded-full bg-red-500">
                                <span className="sr-only">Новое</span>
                            </span>
                        ) : null}
                    </Link>

                    {authors.length > 0 ? <NotificationsFeedItemAuthors authors={authors} /> : null}
                </div>

                <div className="flex items-center justify-between gap-x-4">
                    <span className="truncate text-sm text-gray-500">
                        {getContentTypeLabel(content.type)} · {getTimeAgo(createdAt)}
                    </span>

                    <ContentBlockBookmark
                        contentId={content.id}
                        isAuth
                        isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                    />
                </div>
            </div>
        </article>
    )
}
