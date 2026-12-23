import Link from 'next/link'

import { formatDate } from '@/utils/helpers/dates'
import { buildArticleUrl } from '@/utils/helpers/urls'
import { BlogArticle } from '@/utils/types/blog'

type BlogFeedItemProps = {
    article: BlogArticle
}

export const BlogFeedItem = ({ article }: BlogFeedItemProps) => {
    const articleUrl = buildArticleUrl(article.slug)

    return (
        <div className="relative flex h-full flex-1 flex-col space-y-2 rounded-lg bg-white p-4">
            <div className="flex items-center gap-x-2 text-sm text-gray-500">{formatDate(article.date)}</div>
            <Link
                href={articleUrl}
                className="line-clamp-2 max-h-12 font-semibold text-gray-700 hover:text-gray-950"
                dangerouslySetInnerHTML={{ __html: article.preview.title }}
            />
            <div className="text-sm" dangerouslySetInnerHTML={{ __html: article.preview.description }} />
        </div>
    )
}
