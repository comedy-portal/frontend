'use client'

import ScrollContainer from 'react-indiana-drag-scroll'

import { BlogFeedItem } from '@/components/features/blog/components/blog-feed-item'
import { getAllArticles } from '@/utils/helpers/blog'

export const LandingBlogFeed = () => {
    const articles = getAllArticles({ limit: 10 })
    return (
        <ScrollContainer className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-x-auto">
            {articles.map(article => (
                <BlogFeedItem key={`landing-blog-feed-item-${article.slug}`} article={article} />
            ))}
        </ScrollContainer>
    )
}
