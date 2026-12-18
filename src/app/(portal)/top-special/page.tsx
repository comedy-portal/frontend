import type { Metadata } from 'next'

import Link from 'next/link'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Layout } from '@/components/features/layout/layout/layout'
import { TopContent } from '@/components/features/top-content/top-content'
import { getTopContent } from '@/services/content/content'
import { getSettings } from '@/services/settings/settings'
import { TOP_SPECIAL_NAV } from '@/utils/dict/top-special-nav'
import { ContentType } from '@/utils/enums/common'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildContentListSchema } from '@/utils/helpers/schema-org'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'
import { GetTopContentTake } from '@/utils/redux/services/content/content.types'
import { withAuth } from '@/utils/supertokens/with-auth'

const TITLE = 'Топ стендап-спешлов за всё время'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: TITLE,
    description: 'Лучшие русскоязычные стендап-спешлы за всё время. Рейтинг по оценкам зрителей Камеди Портал, рецензии и где посмотреть.',
    path: buildTopSpecialUrl(),
    keywords: ['топ стендап спешлов', 'лучшие стендап концерты', 'стендап рейтинг', 'стендап на русском'],
})

export default async function TopSpecialAllTimePage() {
    const [settings, topContent] = await Promise.all([
        getSettings(),
        getTopContent({ type: ContentType.SPECIAL, take: GetTopContentTake.FIFTY }),
    ])

    return (
        <>
            <JsonLd
                data={[
                    buildContentListSchema(TITLE, buildTopSpecialUrl(), topContent.items),
                    buildBreadcrumbSchema([{ name: TITLE, path: buildTopSpecialUrl() }]),
                ]}
            />
            {await withAuth({
                render: ({ isAuth }) => (
                    <Layout
                        title="Топ спешлов"
                        size="sm"
                        nav={TOP_SPECIAL_NAV}
                        sidebar={{
                            component: (
                                <div className="space-y-3">
                                    <p>
                                        Этот топ стендап-спешлов <strong>за&nbsp;всё время</strong> формируется
                                        на&nbsp;основе оценок сообщества. В&nbsp;рейтинг попадают выступления, набравшие{' '}
                                        <strong>не&nbsp;менее {settings.topContentMinReviewsCount} оценок</strong>.
                                    </p>
                                    <p>
                                        <Link href="/content/special?sort=rating_asc" className="link">
                                            Оценивайте выступления
                                        </Link>{' '}
                                        и&nbsp;влияйте на&nbsp;результаты.
                                    </p>
                                </div>
                            ),
                            showOnMobile: true,
                        }}
                    >
                        <TopContent
                            type={ContentType.SPECIAL}
                            take={GetTopContentTake.FIFTY}
                            initialData={topContent}
                            isAuth={isAuth}
                        />
                    </Layout>
                ),
            })}
        </>
    )
}
