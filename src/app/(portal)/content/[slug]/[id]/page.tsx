import type { Metadata } from 'next'

import { permanentRedirect } from 'next/navigation'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Content } from '@/components/features/content/content'
import { getContentById } from '@/services/content/content'
import { getUserData } from '@/services/user/user'
import { getAuthorsDisplayNamesForContent } from '@/utils/helpers/authors'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { createMetadata, stripAgentMark } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildContentBreadcrumbs, buildContentSchema } from '@/utils/helpers/schema-org'
import { buildContentUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'
import { IContent } from '@/utils/types/content'

type Params = Promise<{ slug: string; id: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const content = await getContentById(Number(params.id))
    const authors = getAuthorsDisplayNamesForContent(content).map(author => stripAgentMark(author.name))
    const typeLabel = getContentTypeLabel(content.type)

    return createMetadata({
        title: authors.length > 0 ? `${content.name} — ${authors.join(', ')}` : content.name,
        description: content.metaInfo?.description || buildContentDescription(content, authors, typeLabel),
        path: buildContentUrl(content.type, content.id),
        image: content.contentImages[0]?.url,
        type: 'video.movie',
        keywords: [...authors, content.name, typeLabel, 'стендап', 'русский стендап', 'смотреть стендап'],
    })
}

export default async function ContentPage(props: { params: Params }) {
    const params = await props.params
    const content = await getContentById(Number(params.id))
    const canonicalPath = buildContentUrl(content.type, content.id)

    // The type in the URL is only decorative: a wrong one leads to the canonical address
    if (params.slug !== content.type.toLowerCase()) {
        permanentRedirect(canonicalPath)
    }

    return (
        <>
            <JsonLd data={[buildContentSchema(content), buildBreadcrumbSchema(buildContentBreadcrumbs(content))]} />
            {await withAuth({
                getAuthData: async () => {
                    const userData = await getUserData()
                    return userData ? { activeUserId: userData.id } : null
                },
                render: ({ isAuth, data }) => (
                    <Content
                        contentId={content.id}
                        initialData={content}
                        activeUserId={data?.activeUserId ?? null}
                        isAuth={isAuth}
                    />
                ),
            })}
        </>
    )
}

const buildContentDescription = (content: IContent, authors: string[], typeLabel: string): string => {
    const credits = [...authors, String(content.year)].join(', ')
    const rating =
        content.rating.reviewsCount > 0
            ? ` Рейтинг ${content.rating.avgRating.toFixed(1)} из 10 по оценкам зрителей.`
            : ''

    return `${typeLabel} «${content.name}» (${credits}).${rating} Оценки, рецензии и где посмотреть на Камеди Портале.`
}
