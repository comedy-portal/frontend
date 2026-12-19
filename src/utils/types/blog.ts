import { ReactNode } from 'react'

type BlogArticleMetadata = {
    title: string
    description: string
    keywords?: string[]
}

type BlogArticlePreview = {
    image: string
    title: string
    description: string
}

export type BlogArticle = {
    slug: string
    date: string
    preview: BlogArticlePreview
    metadata: BlogArticleMetadata
    title: string
    content: ReactNode
}
