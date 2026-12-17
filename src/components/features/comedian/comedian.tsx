'use client'

import classNames from 'classnames'
import { CircleArrowLeftIcon } from 'lucide-react'

import Link from 'next/link'

import { AuthorContent } from '@/components/features/common/author-content'
import { FactsList } from '@/components/features/common/facts-list'
import { Share } from '@/components/features/common/share'
import { SubscribeButton } from '@/components/features/common/subscribe-button'
import { DescriptionBlock } from '@/components/ui/description-block'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { LinksBlock } from '@/components/ui/links-block'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { formatDate } from '@/utils/helpers/dates'
import { buildAbsoluteUrl, buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { comediansAPI } from '@/utils/redux/services/comedians/comedians.api'
import { SubscriptionType } from '@/utils/redux/services/subscriptions/subscriptions.types'
import { IComedian } from '@/utils/types/comedian'

type ComedianProps = {
    slug: string
    initialData: IComedian
    isAuth: boolean
}

export const Comedian = ({ slug, initialData, isAuth }: ComedianProps) => {
    // The server data renders the page right away; the query adds the user's own data (ratings, subscription)
    const { data: queryData } = comediansAPI.useGetComedianBySlugQuery(slug)

    const comedian = queryData ?? initialData
    const fullName = `${comedian.name} ${comedian.surname}`
    const facts = comedian.metaInfo?.facts ?? []
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <Link href="/comedians" className="inline-flex items-center gap-x-2 hover:text-black">
                <CircleArrowLeftIcon size={24} className="text-inherit" />
                Все комики
            </Link>

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    {facts.length > 0 ? (
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold">Факты</h2>
                            <FactsList facts={facts} />
                        </section>
                    ) : null}

                    <section className="flex-1 space-y-6">
                        <h2 className={classNames('text-2xl font-bold', facts.length === 0 ? 'lg:hidden' : null)}>
                            Все видео
                        </h2>
                        <AuthorContent
                            content={comedian.content}
                            emptyMessage={
                                <>
                                    У этого комика пока нет контента.
                                    <br />
                                    Зайдите позже, возможно, он скоро появится.
                                </>
                            }
                            isAuth={isAuth}
                        />
                    </section>
                </div>

                <div className="flex shrink-0 flex-col gap-y-12 md:flex-row md:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <ImageWithFallback
                        src={assetsUrlBuilder('comedians', `${comedian.slug}.jpg`)}
                        alt={fullName}
                        width={368}
                        height={368}
                        preload
                        className="aspect-square w-full rounded-lg md:size-75 lg:size-auto"
                    />

                    <div className="flex flex-col gap-y-6">
                        <section className="space-y-6">
                            <h1 className="text-4xl font-bold">
                                {fullName}
                                {comedian.isAgent ? '\u00A0*' : null}
                            </h1>
                            {comedian.metaInfo?.description ? (
                                <DescriptionBlock text={comedian.metaInfo.description} limit={200} />
                            ) : null}
                        </section>

                        {comedian.birthDay ? (
                            <section className="space-y-2">
                                <h2 className="font-bold">Дата рождения</h2>
                                <p>{formatDate(comedian.birthDay)}</p>
                            </section>
                        ) : null}

                        {comedian.groups.length > 0 ? (
                            <section className="space-y-2">
                                <h2 className="font-bold">Группы</h2>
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

                        {isUserDataLoading ? null : (
                            <SubscribeButton
                                id={comedian.id}
                                type={SubscriptionType.COMEDIAN}
                                isActive={(comedian.comedianSubscriptions?.length ?? 0) > 0}
                                isAuth={isAuth}
                            />
                        )}

                        <Share
                            title={fullName}
                            text={comedian.metaInfo?.description}
                            url={buildAbsoluteUrl(buildComedianUrl(comedian.slug))}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
