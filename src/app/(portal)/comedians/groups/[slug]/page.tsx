import type { Metadata } from 'next'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Group } from '@/components/features/group/group'
import { getGroupBySlug } from '@/services/groups/groups'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildGroupSchema } from '@/utils/helpers/schema-org'
import { buildGroupUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ slug: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const group = await getGroupBySlug(params.slug)

    return createMetadata({
        title: `${group.name}, комедийная группа`,
        description:
            group.metaInfo?.description ||
            `Комедийная группа ${group.name}. Участники, шоу и лучшие выступления с оценками и рецензиями зрителей на Камеди Портале.`,
        path: buildGroupUrl(group.slug),
        image: assetsUrlBuilder('groups', `${group.slug}.jpg`),
        keywords: [group.name, `${group.name} стендап`, `${group.name} шоу`, 'группа комиков', 'комедийная команда'],
    })
}

export default async function GroupPage(props: { params: Params }) {
    const params = await props.params
    // Server data for the first render, so the page content is in the HTML for search engines
    const group = await getGroupBySlug(params.slug)

    return (
        <>
            <JsonLd
                data={[
                    buildGroupSchema(group),
                    buildBreadcrumbSchema([
                        { name: 'Группы комиков', path: '/comedians/groups' },
                        { name: group.name, path: buildGroupUrl(group.slug) },
                    ]),
                ]}
            />
            {await withAuth({
                render: ({ isAuth }) => <Group slug={params.slug} initialData={group} isAuth={isAuth} />,
            })}
        </>
    )
}
