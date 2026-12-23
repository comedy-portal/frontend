import type { Metadata } from 'next'

import { permanentRedirect } from 'next/navigation'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Content } from '@/components/features/content/content'
import { getContentById } from '@/services/content/content'
import { getContentPlayback } from '@/services/content/content-playback'
import { getUserData } from '@/services/user/user'
import { getAuthorsDisplayNamesForContent } from '@/utils/helpers/authors'
import { getTopSpecialArticleUrl } from '@/utils/helpers/blog'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { createMetadata, stripAgentMark } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildContentBreadcrumbs, buildContentSchema } from '@/utils/helpers/schema-org'
import { parseTopSpecialAward } from '@/utils/helpers/top-specials'
import { buildContentUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'
import { ContentEntity } from '@/utils/types/content'

type Params = Promise<{ slug: string; id: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const content = await getContentById(Number(params.id))
    const playback = await getContentPlayback(content.metaInfo?.links)
    const authors = getAuthorsDisplayNamesForContent(content).map(author => stripAgentMark(author.name))
    const typeLabel = getContentTypeLabel(content.type)
    const title = authors.length > 0 ? `${content.name} — ${authors.join(', ')}` : content.name

    return createMetadata({
        title: `${title}, смотреть онлайн`,
        description: buildContentDescription(content, authors, typeLabel, playback.type === 'player'),
        path: buildContentUrl(content.type, content.id),
        image: content.contentImages[0]?.url,
        type: 'video.movie',
        keywords: [
            ...authors,
            content.name,
            typeLabel,
            'стендап',
            'русский стендап',
            `${content.name} смотреть онлайн`,
            'смотреть стендап',
            'смотреть онлайн',
            'смотреть бесплатно',
        ],
    })
}

export default async function ContentPage(props: { params: Params }) {
    const params = await props.params
    const content = await getContentById(Number(params.id))
    const canonicalPath = buildContentUrl(content.type, content.id)

    if (params.slug !== content.type.toLowerCase()) {
        permanentRedirect(canonicalPath)
    }

    const playback = await getContentPlayback(content.metaInfo?.links)
    const award = parseTopSpecialAward(content.awards[0]?.name ?? '')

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
                        playback={playback}
                        award={award}
                        awardArticleUrl={award ? getTopSpecialArticleUrl(award.year) : null}
                        activeUserId={data?.activeUserId ?? null}
                        isAuth={isAuth}
                    />
                ),
            })}
        </>
    )
}

// Without the player the page only links to the source, so the text does not say the video plays here
const buildContentDescription = (
    content: ContentEntity,
    authors: string[],
    typeLabel: string,
    hasPlayer: boolean,
): string => {
    if (content.metaInfo?.description) {
        const offer = hasPlayer
            ? `Смотрите «${content.name}» онлайн бесплатно на Камеди Портал.`
            : `Где смотреть «${content.name}» онлайн бесплатно, оценки и рецензии на Камеди Портал.`

        return `${offer} ${content.metaInfo.description}`
    }

    const credits = [...authors, String(content.year)].join(', ')
    const rating = content.rating?.reviewsCount
        ? ` Рейтинг ${content.rating.avgRating.toFixed(1)} из 10 по оценкам зрителей.`
        : ''

    const offer = hasPlayer
        ? 'Смотрите онлайн бесплатно на Камеди Портал, читайте рецензии и ставьте оценки.'
        : 'Где смотреть онлайн бесплатно, оценки и рецензии на Камеди Портал.'

    return `${typeLabel} «${content.name}» (${credits}).${rating} ${offer}`
}
