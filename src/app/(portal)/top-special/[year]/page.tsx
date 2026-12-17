import type { Metadata } from 'next'

import Link from 'next/link'
import { notFound } from 'next/navigation'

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
import { isTopSpecialYear } from '@/utils/validation'

type Params = Promise<{ year: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const year = Number(params.year)

    if (!isTopSpecialYear(year)) {
        notFound()
    }

    return createMetadata({
        title: `Топ стендап-спешлов ${year} года`,
        description: `Лучшие русскоязычные стендап-спешлы ${year} года. Рейтинг по оценкам зрителей Камеди Портала, рецензии и где посмотреть.`,
        path: buildTopSpecialUrl(year),
        keywords: [
            `стендап на русском ${year}`,
            'топ стендап концертов',
            `лучшие стендап концерты ${year}`,
            `стендап рейтинг ${year}`,
        ],
    })
}

export default async function TopSpecialYearPage(props: { params: Params }) {
    const params = await props.params
    const year = Number(params.year)

    if (!isTopSpecialYear(year)) {
        notFound()
    }

    const [settings, topContent] = await Promise.all([
        getSettings(),
        getTopContent({ type: ContentType.SPECIAL, year, take: GetTopContentTake.FIFTY }),
    ])
    const isCurrentYear = year === settings.currentYear
    const title = `Топ стендап-спешлов ${year} года`

    return (
        <>
            <JsonLd
                data={[
                    buildContentListSchema(title, buildTopSpecialUrl(year), topContent.items),
                    buildBreadcrumbSchema([{ name: title, path: buildTopSpecialUrl(year) }]),
                ]}
            />
            {await withAuth({
                render: ({ isAuth }) => (
                    <Layout
                        title="Топ спешлов"
                        size="sm"
                        nav={TOP_SPECIAL_NAV}
                        sidebar={{
                            component: isCurrentYear ? (
                                <div className="space-y-3">
                                    <p>
                                        Этот топ стендап-спешлов <strong>за&nbsp;{year}&nbsp;год</strong> формируется
                                        на&nbsp;основе оценок сообщества. В&nbsp;рейтинг попадают выступления, набравшие{' '}
                                        <strong>
                                            не&nbsp;менее {settings.currentYearTopSpecialsMinReviewsCount} оценок
                                        </strong>
                                        .
                                    </p>
                                    <p>
                                        Любимый спешл ещё не&nbsp;в&nbsp;топе?{' '}
                                        <Link
                                            href={`/content/special?sort=rating_asc&min_year=${year}&max_year=${year}`}
                                            className="link"
                                        >
                                            Оценивайте выступления
                                        </Link>{' '}
                                        и&nbsp;влияйте на&nbsp;результаты.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <p>
                                        Этот топ стендап-спешлов <strong>за&nbsp;{year}&nbsp;год</strong> сформирован
                                        на&nbsp;основе оценок сообщества. В&nbsp;рейтинг попали выступления, набравшие{' '}
                                        <strong>не&nbsp;менее {settings.topContentMinReviewsCount} оценок</strong>.
                                    </p>
                                    <p>
                                        Победители уже{' '}
                                        <Link href="/blog/top-3-specials-2025" className="link" target="_blank">
                                            определены
                                        </Link>
                                        , награды вручены. При этом рейтинг может обновляться, не&nbsp;влияя
                                        на&nbsp;итоги года.
                                    </p>
                                </div>
                            ),
                            showOnMobile: true,
                        }}
                    >
                        <TopContent
                            type={ContentType.SPECIAL}
                            year={year}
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
