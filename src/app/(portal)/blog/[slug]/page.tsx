import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { Article } from '@/components/features/article/article'
import { JsonLd } from '@/components/features/common/seo/json-ld'
import { getArticle } from '@/utils/helpers/blog'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildArticleSchema, buildBreadcrumbSchema } from '@/utils/helpers/schema-org'
import { buildArticleUrl } from '@/utils/helpers/urls'

type Params = Promise<{ slug: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const article = getArticle(params.slug)

    if (!article) {
        notFound()
    }

    return createMetadata({
        title: article.metadata.title,
        description: article.metadata.description,
        path: buildArticleUrl(article.slug),
        image: article.preview.image,
        type: 'article',
        keywords: article.metadata.keywords,
        publishedTime: article.date,
    })
}

export default async function BlogArticlePage(props: { params: Params }) {
    const params = await props.params
    const article = getArticle(params.slug)

    if (!article) {
        notFound()
    }

    return (
        <>
            <JsonLd
                data={[
                    buildArticleSchema(article),
                    buildBreadcrumbSchema([
                        { name: 'Блог', path: '/blog' },
                        { name: article.metadata.title, path: buildArticleUrl(article.slug) },
                    ]),
                ]}
            />
            <Article slug={article.slug} date={article.date} title={article.title} content={article.content} />
        </>
    )
}
