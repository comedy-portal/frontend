import type { Metadata } from 'next'

import { Comedian } from '@/components/features/comedian/comedian'
import { JsonLd } from '@/components/features/common/seo/json-ld'
import { getComedianBySlug } from '@/services/comedians/comedians'
import { ContentType } from '@/utils/enums/common'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { getComedianFullName } from '@/utils/helpers/authors'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildComedianSchema } from '@/utils/helpers/schema-org'
import { buildComedianUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'
import { ComedianDetailsEntity } from '@/utils/types/comedian'

type Params = Promise<{ slug: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const comedian = await getComedianBySlug(params.slug)
    const fullName = getComedianFullName(comedian)

    return createMetadata({
        title: `${fullName}, стендап и спешлы`,
        description: buildComedianDescription(comedian, fullName),
        path: buildComedianUrl(comedian.slug),
        image: assetsUrlBuilder('comedians', `${comedian.slug}.jpg`),
        type: 'profile',
        keywords: [fullName, `${fullName} стендап`, `${fullName} спешл`, 'стендап комик', 'русский стендап'],
    })
}

export default async function ComedianPage(props: { params: Params }) {
    const params = await props.params
    const comedian = await getComedianBySlug(params.slug)

    return (
        <>
            <JsonLd
                data={[
                    buildComedianSchema(comedian),
                    buildBreadcrumbSchema([
                        { name: 'Комики', path: '/comedians' },
                        { name: getComedianFullName(comedian), path: buildComedianUrl(comedian.slug) },
                    ]),
                ]}
            />
            {await withAuth({
                render: ({ isAuth }) => <Comedian slug={params.slug} initialData={comedian} isAuth={isAuth} />,
            })}
        </>
    )
}

// The latest special goes first: search results cut long descriptions
const buildComedianDescription = (comedian: ComedianDetailsEntity, fullName: string): string => {
    const biography = comedian.metaInfo?.description

    if (!biography) {
        return `${fullName}. Биография, лучшие стендап-выступления и спешлы с оценками и рецензиями зрителей на Камеди Портал.`
    }

    // The API returns the newest content first
    const latestSpecial = comedian.content.find(item => item.type === ContentType.SPECIAL)

    return latestSpecial
        ? `${fullName}, последний спешл «${latestSpecial.name}» (${latestSpecial.year}). ${biography}`
        : biography
}
