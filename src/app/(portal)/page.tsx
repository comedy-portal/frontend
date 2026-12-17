import type { Metadata } from 'next'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Landing } from '@/components/features/landing/landing'
import { SITE_NAME } from '@/utils/constants'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/utils/helpers/schema-org'
import { withAuth } from '@/utils/supertokens/with-auth'

export const metadata: Metadata = {
    ...createMetadata({
        path: '/',
        keywords: [
            'Камеди Портал',
            'русский стендап',
            'комедийный портал',
            'стендап концерты',
            'рецензии на стендап',
            'топ стендап концертов',
        ],
    }),
    // The home page shows the bare site name, without the title template
    title: { absolute: `${SITE_NAME} — лучшие стендапы и комедийные шоу с оценками и рецензиями` },
}

export default async function HomePage() {
    return (
        <>
            <JsonLd data={[buildWebSiteSchema(), buildOrganizationSchema()]} />
            {await withAuth({
                render: ({ isAuth }) => <Landing isAuth={isAuth} />,
            })}
        </>
    )
}
