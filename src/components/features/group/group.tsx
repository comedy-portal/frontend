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
import { buildAbsoluteUrl, buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { groupsAPI } from '@/utils/redux/services/groups/groups.api'
import { SubscriptionType } from '@/utils/redux/services/subscriptions/subscriptions.types'
import { IGroup } from '@/utils/types/group'

type GroupProps = {
    slug: string
    initialData: IGroup
    isAuth: boolean
}

export const Group = ({ slug, initialData, isAuth }: GroupProps) => {
    // The server data renders the page right away; the query adds the user's own data (ratings, subscription)
    const { data: queryData } = groupsAPI.useGetGroupsBySlugQuery(slug)

    const group = queryData ?? initialData
    const facts = group.metaInfo?.facts ?? []
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <Link href="/comedians/groups" className="inline-flex items-center gap-x-2 hover:text-black">
                <CircleArrowLeftIcon size={24} className="text-inherit" />
                Все группы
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
                            content={group.content}
                            emptyMessage={
                                <>
                                    У этой группы пока нет контента.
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
                        src={assetsUrlBuilder('groups', `${group.slug}.jpg`)}
                        alt={group.name}
                        width={368}
                        height={368}
                        preload
                        className="aspect-square w-full rounded-lg md:size-75 lg:size-auto"
                    />

                    <div className="flex flex-col gap-y-6">
                        <section className="space-y-6">
                            <h1 className="text-4xl font-bold">{group.name}</h1>
                            {group.metaInfo?.description ? (
                                <DescriptionBlock text={group.metaInfo.description} limit={200} />
                            ) : null}
                        </section>

                        <div className="flex flex-col gap-y-6 md:flex-row md:gap-x-12 lg:flex-col lg:gap-x-0">
                            <section className="space-y-2">
                                <h2 className="font-bold">Участники</h2>
                                {group.comedians.map(comedian => (
                                    <div key={`group-member-${comedian.id}`}>
                                        <Link href={buildComedianUrl(comedian.slug.toLowerCase())} className="link">
                                            {comedian.name} {comedian.surname}
                                        </Link>
                                    </div>
                                ))}
                            </section>

                            <LinksBlock caption="Ссылки" links={group.metaInfo?.links ?? []} />

                            <div className="flex flex-col gap-y-6">
                                {isUserDataLoading ? null : (
                                    <SubscribeButton
                                        id={group.id}
                                        type={SubscriptionType.GROUP}
                                        isActive={(group.groupSubscriptions?.length ?? 0) > 0}
                                        isAuth={isAuth}
                                    />
                                )}

                                <Share
                                    title={group.name}
                                    text={group.metaInfo?.description}
                                    url={buildAbsoluteUrl(buildGroupUrl(group.slug))}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
