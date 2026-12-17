import type { Metadata } from 'next'

import { Comedian } from '@/components/features/comedian/comedian'
import { JsonLd } from '@/components/features/common/seo/json-ld'
import { getComedianBySlug } from '@/services/comedians/comedians'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildComedianSchema } from '@/utils/helpers/schema-org'
import { buildComedianUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ slug: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const comedian = await getComedianBySlug(params.slug)
    const fullName = `${comedian.name} ${comedian.surname}`

    return createMetadata({
        title: `${fullName}, стендап и спешлы`,
        description:
            comedian.metaInfo?.description ||
            `${fullName}. Биография, лучшие стендап-выступления и спешлы с оценками и рецензиями зрителей на Камеди Портале.`,
        path: buildComedianUrl(comedian.slug),
        image: assetsUrlBuilder('comedians', `${comedian.slug}.jpg`),
        type: 'profile',
        keywords: [fullName, `${fullName} стендап`, `${fullName} спешл`, 'стендап комик', 'русский стендап'],
    })
}

export default async function ComedianPage(props: { params: Params }) {
    const params = await props.params
    // Server data for the first render, so the page content is in the HTML for search engines
    const comedian = await getComedianBySlug(params.slug)

    return (
        <>
            <JsonLd
                data={[
                    buildComedianSchema(comedian),
                    buildBreadcrumbSchema([
                        { name: 'Комики', path: '/comedians' },
                        { name: `${comedian.name} ${comedian.surname}`, path: buildComedianUrl(comedian.slug) },
                    ]),
                ]}
            />
            {await withAuth({
                render: ({ isAuth }) => <Comedian slug={params.slug} initialData={comedian} isAuth={isAuth} />,
            })}
        </>
    )
}
