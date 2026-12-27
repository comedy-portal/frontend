'use client'

import classNames from 'classnames'

import Link from 'next/link'

import { AuthorContent } from '@/components/features/common/author-content'
import { FactsSection } from '@/components/features/common/facts-section'
import { Share } from '@/components/features/common/share'
import { SubscribeButton } from '@/components/features/common/subscribe-button'
import { BackLink } from '@/components/ui/back-link'
import { DescriptionBlock } from '@/components/ui/description-block'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { LinksBlock } from '@/components/ui/links-block'
import { Skeleton } from '@/components/ui/skeleton'
import { SubscriptionType } from '@/utils/enums/common'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { formatComedianName, getComedianFullName } from '@/utils/helpers/authors'
import { formatDate } from '@/utils/helpers/dates'
import { buildAbsoluteUrl, buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { comediansAPI } from '@/utils/redux/services/comedians/comedians.api'
import { ComedianDetailsEntity } from '@/utils/types/comedian'

type ComedianProps = {
    slug: string
    initialData: ComedianDetailsEntity
    isAuth: boolean
}

export const Comedian = ({ slug, initialData, isAuth }: ComedianProps) => {
    const { data: queryData } = comediansAPI.useGetComedianBySlugQuery(slug)

    const comedian = queryData ?? initialData
    const fullName = getComedianFullName(comedian)
    const facts = comedian.metaInfo?.facts ?? []
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <div className="flex items-center justify-between gap-x-4">
                <BackLink href="/comedians">Все комики</BackLink>
                <Share
                    title={fullName}
                    text={comedian.metaInfo?.description}
                    url={buildAbsoluteUrl(buildComedianUrl(comedian.slug))}
                />
            </div>

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <FactsSection facts={facts} />

                    <section className="flex-1 space-y-6">
                        <h2 className={classNames('text-2xl font-semibold', facts.length === 0 ? 'lg:hidden' : null)}>
                            Все видео
                        </h2>
                        <AuthorContent
                            content={comedian.content}
                            emptyMessage={
                                <>
                                    У&nbsp;этого комика пока нет контента.
                                    <br />
                                    Зайдите позже, возможно, он скоро появится.
                                </>
                            }
                            isAuth={isAuth}
                        />
                    </section>
                </div>

                <div className="flex shrink-0 flex-col gap-y-12 sm:flex-row sm:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <ImageWithFallback
                        src={assetsUrlBuilder('comedians', `${comedian.slug}.jpg`)}
                        alt={fullName}
                        width={368}
                        height={368}
                        preload
                        className="aspect-square w-full rounded-lg sm:size-60 md:size-75 lg:size-auto"
                    />

                    <div className="flex min-w-0 flex-col gap-y-6 sm:flex-1">
                        <section className="space-y-6">
                            <h1 className="text-4xl font-semibold">{formatComedianName(comedian)}</h1>
                            {comedian.metaInfo?.description ? (
                                <DescriptionBlock text={comedian.metaInfo.description} limit={200} />
                            ) : null}
                        </section>

                        {isUserDataLoading ? (
                            <Skeleton className="h-12 rounded-lg bg-gray-200" />
                        ) : (
                            <SubscribeButton
                                id={comedian.id}
                                type={SubscriptionType.COMEDIAN}
                                isActive={(comedian.comedianSubscriptions?.length ?? 0) > 0}
                                isAuth={isAuth}
                            />
                        )}

                        {comedian.birthDay ? (
                            <section className="space-y-2">
                                <h2 className="font-semibold">Дата рождения</h2>
                                <p>{formatDate(comedian.birthDay)}</p>
                            </section>
                        ) : null}

                        {comedian.groups.length > 0 ? (
                            <section className="space-y-2">
                                <h2 className="font-semibold">Группы</h2>
                                {comedian.groups.map(group => (
                                    <div key={`comedian-group-${group.slug}`}>
                                        <Link href={buildGroupUrl(group.slug)} className="link">
                                            {group.name}
                                        </Link>
                                    </div>
                                ))}
                            </section>
                        ) : null}

                        <LinksBlock caption="Ссылки" links={comedian.metaInfo?.links ?? []} />
                    </div>
                </div>
            </div>
        </div>
    )
}
