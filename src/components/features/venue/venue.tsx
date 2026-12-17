'use client'

import { CircleArrowLeftIcon } from 'lucide-react'

import Link from 'next/link'

import { Share } from '@/components/features/common/share'
import { DescriptionBlock } from '@/components/ui/description-block'
import { ExternalLink } from '@/components/ui/external-link'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { LinksBlock } from '@/components/ui/links-block'
import { CONTACT_EMAIL } from '@/utils/constants'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { buildAbsoluteUrl, buildVenueUrl, buildYandexMapsUrl } from '@/utils/helpers/urls'
import { venuesAPI } from '@/utils/redux/services/venues/venues.api'
import { IVenue } from '@/utils/types/venues'

import { VenueMap } from './components/venue-map'

type VenueProps = {
    slug: string
    initialData: IVenue
}

export const Venue = ({ slug, initialData }: VenueProps) => {
    const { data: queryData } = venuesAPI.useGetVenueBySlugQuery(slug)

    const venue = queryData ?? initialData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <Link href="/venues" className="inline-flex items-center gap-x-2 hover:text-black">
                <CircleArrowLeftIcon size={24} className="text-inherit" />
                Все площадки
            </Link>

            <div className="flex flex-col-reverse gap-12 lg:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <ImageWithFallback
                        src={assetsUrlBuilder('venues', `${venue.slug}.jpg`)}
                        alt={venue.name}
                        width={800}
                        height={450}
                        preload
                        className="aspect-video w-full rounded-lg md:size-75 lg:size-auto"
                    />

                    {venue.description ? (
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold">Описание</h2>
                            <DescriptionBlock text={venue.description} limit={1000} />
                        </section>
                    ) : null}
                </div>

                <div className="flex shrink-0 flex-col gap-y-12 md:flex-row md:gap-x-6 lg:w-75 lg:flex-col xl:w-92">
                    <VenueMap name={venue.name} lat={venue.lat} lng={venue.lng} />

                    <div className="flex flex-col gap-y-6">
                        <h1 className="text-4xl font-bold">{venue.name}</h1>

                        {venue.city ? (
                            <section className="space-y-2">
                                <h2 className="font-bold">Город</h2>
                                <p>{venue.city}</p>
                            </section>
                        ) : null}

                        {venue.address ? (
                            <section className="space-y-2">
                                <h2 className="font-bold">Адрес</h2>
                                <address className="not-italic">
                                    <ExternalLink href={buildYandexMapsUrl(venue.lat, venue.lng)} className="link">
                                        {venue.address}
                                    </ExternalLink>
                                </address>
                            </section>
                        ) : null}

                        <LinksBlock caption="Ссылки" links={venue.metaInfo?.links ?? []} />

                        <p className="text-sm text-gray-400">
                            Данные могут обновляться — актуальную информацию смотрите на сайте площадки. Если нашли
                            неточность или стендап-клуба нет в списке, сообщите нам через{' '}
                            <Link href={`mailto:${CONTACT_EMAIL}`} className="link">
                                почту
                            </Link>{' '}
                            или форму добавления контента.
                        </p>

                        <Share
                            title={venue.name}
                            text={venue.description}
                            url={buildAbsoluteUrl(buildVenueUrl(venue.slug))}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
