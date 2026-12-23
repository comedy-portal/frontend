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
import { formatComedianName } from '@/utils/helpers/authors'
import { buildAbsoluteUrl, buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { groupsAPI } from '@/utils/redux/services/groups/groups.api'
import { GroupEntity } from '@/utils/types/group'

type GroupProps = {
    slug: string
    initialData: GroupEntity
    isAuth: boolean
}

export const Group = ({ slug, initialData, isAuth }: GroupProps) => {
    const { data: queryData } = groupsAPI.useGetGroupsBySlugQuery(slug)

    const group = queryData ?? initialData
    const facts = group.metaInfo?.facts ?? []
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <BackLink href="/comedians/groups">Все группы</BackLink>

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <FactsSection facts={facts} />

                    <section className="flex-1 space-y-6">
                        <h2 className={classNames('text-2xl font-semibold', facts.length === 0 ? 'lg:hidden' : null)}>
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

                <div className="flex shrink-0 flex-col gap-y-12 sm:flex-row sm:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <ImageWithFallback
                        src={assetsUrlBuilder('groups', `${group.slug}.jpg`)}
                        alt={group.name}
                        width={368}
                        height={368}
                        preload
                        className="aspect-square w-full rounded-lg sm:size-60 md:size-75 lg:size-auto"
                    />

                    <div className="flex min-w-0 flex-col gap-y-6 sm:flex-1">
                        <section className="space-y-6">
                            <h1 className="text-4xl font-semibold">{group.name}</h1>
                            {group.metaInfo?.description ? (
                                <DescriptionBlock text={group.metaInfo.description} limit={200} />
                            ) : null}
                        </section>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                            <section className="space-y-2">
                                <h2 className="font-semibold">Участники</h2>
                                {group.comedians.map(comedian => (
                                    <div key={`group-member-${comedian.id}`}>
                                        <Link href={buildComedianUrl(comedian.slug.toLowerCase())} className="link">
                                            {formatComedianName(comedian)}
                                        </Link>
                                    </div>
                                ))}
                            </section>

                            <LinksBlock caption="Ссылки" links={group.metaInfo?.links ?? []} />

                            <div className="flex flex-col gap-y-6 sm:col-span-2 lg:col-span-1">
                                {isUserDataLoading ? (
                                    <Skeleton className="h-12 rounded-lg bg-gray-200" />
                                ) : (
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
