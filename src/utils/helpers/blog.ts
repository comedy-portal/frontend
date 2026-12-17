import { blogArticles } from '@/content/blog'
import { BlogArticle } from '@/utils/types/blog'

// Newest first
export const getAllArticles = (options: { limit?: number } = {}): BlogArticle[] => {
    const articles = [...blogArticles].sort((a, b) => +new Date(b.date) - +new Date(a.date))

    return options.limit === undefined ? articles : articles.slice(0, options.limit)
}

export const getArticle = (slug: string): BlogArticle | undefined => {
    return blogArticles.find(article => article.slug === slug)
}
