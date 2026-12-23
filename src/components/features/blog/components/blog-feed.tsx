import { BlogArticle } from '@/utils/types/blog'

import { BlogFeedItem } from './blog-feed-item'

type BlogFeedProps = {
    articles: BlogArticle[]
}

export const BlogFeed = ({ articles }: BlogFeedProps) => {
    return (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map(article => (
                <BlogFeedItem key={`blog-feed-item-${article.slug}`} article={article} />
            ))}
        </div>
    )
}
