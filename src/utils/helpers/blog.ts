import { blogArticles } from '@/content/blog'
import { buildArticleUrl } from '@/utils/helpers/urls'
import { BlogArticle } from '@/utils/types/blog'

export const getAllArticles = (options: { limit?: number } = {}): BlogArticle[] => {
    const articles = [...blogArticles].sort((a, b) => +new Date(b.date) - +new Date(a.date))

    return options.limit === undefined ? articles : articles.slice(0, options.limit)
}

export const getArticle = (slug: string): BlogArticle | undefined => {
    return blogArticles.find(article => article.slug === slug)
}

// The article about the winners is written by hand, so for some time after the New Year there is none
export const getTopSpecialArticleUrl = (year: number): string | null => {
    const article = getArticle(`top-3-specials-${year}`)
    return article ? buildArticleUrl(article.slug) : null
}
