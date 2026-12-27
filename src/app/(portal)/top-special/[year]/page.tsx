import type { Metadata } from 'next'

import Link from 'next/link'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Layout } from '@/components/features/layout/layout/layout'
import { TopContent } from '@/components/features/top-content/top-content'
import { getTopContent } from '@/services/content/content'
import { getSettings } from '@/services/settings/settings'
import { ContentType } from '@/utils/enums/common'
import { getTopSpecialArticleUrl } from '@/utils/helpers/blog'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildContentListSchema } from '@/utils/helpers/schema-org'
import { buildTopSpecialNav, getCurrentTopSpecialYear, isTopSpecialYear } from '@/utils/helpers/top-specials'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'
import { GetTopContentTake } from '@/utils/redux/services/content/content.types'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ year: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const [params, settings] = await Promise.all([props.params, getSettings()])
    const year = Number(params.year)

    if (!isTopSpecialYear(settings.topSpecials.years, year)) {
        notFound()
    }

    const topContent = await getTopContent({ type: ContentType.SPECIAL, year, take: GetTopContentTake.FIFTY })

    return createMetadata({
        title: `Топ стендап-спешлов ${year} года`,
        description: `Лучшие русскоязычные стендап-спешлы ${year} года. Рейтинг по оценкам зрителей Камеди Портал, рецензии и где посмотреть.`,
        path: buildTopSpecialUrl(year),
        keywords: [
            `стендап на русском ${year}`,
            'топ стендап концертов',
            `лучшие стендап концерты ${year}`,
            `стендап рейтинг ${year}`,
        ],
        // A new top is empty until its first specials get enough ratings
        noindex: topContent.items.length === 0,
    })
}

export default async function TopSpecialYearPage(props: { params: Params }) {
    const [params, settings] = await Promise.all([props.params, getSettings()])
    const year = Number(params.year)

    if (!isTopSpecialYear(settings.topSpecials.years, year)) {
        notFound()
    }

    const topContent = await getTopContent({ type: ContentType.SPECIAL, year, take: GetTopContentTake.FIFTY })
    const isCurrentYear = year === getCurrentTopSpecialYear(settings.topSpecials.years)
    const articleUrl = getTopSpecialArticleUrl(year)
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
                        title={`Топ спешлов ${year}`}
                        size="sm"
                        nav={buildTopSpecialNav(settings.topSpecials.years)}
                        sidebar={{
                            component: isCurrentYear ? (
                                <div className="space-y-3">
                                    <p>
                                        Этот топ стендап-спешлов <strong>за&nbsp;{year}&nbsp;год</strong> формируется
                                        на&nbsp;основе оценок сообщества.
                                    </p>
                                    <p>
                                        Любимый спешл ещё не&nbsp;в&nbsp;топе?{' '}
                                        <Link
                                            href={`/content/special?sort=rating_asc&min_year=${year}&max_year=${year}`}
                                            className="link"
                                            target="_blank"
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
                                        на&nbsp;основе оценок сообщества.
                                    </p>
                                    <p>
                                        Победители уже{' '}
                                        {articleUrl ? (
                                            <Link href={articleUrl} className="link" target="_blank">
                                                определены
                                            </Link>
                                        ) : (
                                            'определены'
                                        )}
                                        , награды вручены. При этом рейтинг может обновляться, не&nbsp;влияя
                                        на&nbsp;итоги года.
                                    </p>
                                </div>
                            ),
                            shouldShowOnMobile: true,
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
