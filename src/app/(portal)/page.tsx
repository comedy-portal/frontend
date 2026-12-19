import type { Metadata } from 'next'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Landing } from '@/components/features/landing/landing'
import { getSettings } from '@/services/settings/settings'
import { SITE_NAME } from '@/utils/constants'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/utils/helpers/schema-org'
import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'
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
    title: { absolute: `${SITE_NAME} — лучшие стендапы и комедийные шоу с оценками и рецензиями` },
}

export default async function HomePage() {
    const settings = await getSettings()
    const topSpecialYear = getCurrentTopSpecialYear(settings.topSpecials.years)

    return (
        <>
            <JsonLd data={[buildWebSiteSchema(), buildOrganizationSchema(settings.supportEmail)]} />
            {await withAuth({
                render: ({ isAuth }) => <Landing topSpecialYear={topSpecialYear} isAuth={isAuth} />,
            })}
        </>
    )
}
