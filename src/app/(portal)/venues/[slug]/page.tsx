import type { Metadata } from 'next'

import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Venue } from '@/components/features/venue/venue'
import { getVenueBySlug } from '@/services/venues/venues'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildBreadcrumbSchema, buildVenueSchema } from '@/utils/helpers/schema-org'
import { buildVenueUrl } from '@/utils/helpers/urls'

type Params = Promise<{ slug: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const venue = await getVenueBySlug(params.slug)

    return createMetadata({
        title: `${venue.name} — ${venue.city}`,
        description:
            venue.description ||
            `${venue.name}, ${venue.city}${venue.address ? `, ${venue.address}` : ''}. Стендап-площадка, где выступают русскоязычные комики. Адрес, карта и ссылки на Камеди Портале.`,
        path: buildVenueUrl(venue.slug),
        image: assetsUrlBuilder('venues', `${venue.slug}.jpg`),
        keywords: [
            venue.name,
            venue.city,
            `стендап ${venue.city}`,
            `стендап клуб ${venue.city}`,
            'русский стендап',
            'стендап на русском',
            'open mic',
        ],
    })
}

export default async function VenuePage(props: { params: Params }) {
    const params = await props.params
    // Server data for the first render, so the page content is in the HTML for search engines
    const venue = await getVenueBySlug(params.slug)

    return (
        <>
            <JsonLd
                data={[
                    buildVenueSchema(venue),
                    buildBreadcrumbSchema([
                        { name: 'Площадки', path: '/venues' },
                        { name: venue.name, path: buildVenueUrl(venue.slug) },
                    ]),
                ]}
            />
            <Venue slug={params.slug} initialData={venue} />
        </>
    )
}
