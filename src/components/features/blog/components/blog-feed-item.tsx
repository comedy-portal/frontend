import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { formatDate } from '@/utils/helpers/dates'
import { buildArticleUrl } from '@/utils/helpers/urls'
import { BlogArticle } from '@/utils/types/blog'

type BlogFeedItemProps = {
    article: BlogArticle
}

export const BlogFeedItem = ({ article }: BlogFeedItemProps) => {
    const articleUrl = buildArticleUrl(article.slug)

    return (
        <div className="relative flex h-full flex-1 flex-col gap-y-4 rounded-lg bg-white p-4">
            <Link href={articleUrl}>
                <ImageWithFallback
                    src={article.preview.image}
                    width={254}
                    height={160}
                    className="h-auto w-full rounded-lg align-top"
                    alt={article.preview.title}
                />
            </Link>

            <div className="space-y-2">
                <div className="flex items-center gap-x-2 text-sm text-gray-500">{formatDate(article.date)}</div>
                <Link
                    href={articleUrl}
                    className="line-clamp-2 max-h-12 font-semibold"
                    dangerouslySetInnerHTML={{ __html: article.preview.title }}
                />
                <div className="text-sm" dangerouslySetInnerHTML={{ __html: article.preview.description }} />
            </div>
        </div>
    )
}
