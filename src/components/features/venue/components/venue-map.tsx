import Image from 'next/image'
import Link from 'next/link'

import { YANDEX_MAPS_ZOOM, buildYandexMapsUrl } from '@/utils/helpers/urls'

const MAP_SIZE = 450

type VenueMapProps = {
    name: string
    lat: number
    lng: number
}

export const VenueMap = ({ name, lat, lng }: VenueMapProps) => {
    // Yandex expects "lng,lat"; `pm2rdm` is a red marker
    const imageParams = new URLSearchParams({
        ll: `${lng},${lat}`,
        z: String(YANDEX_MAPS_ZOOM),
        l: 'map',
        size: `${MAP_SIZE},${MAP_SIZE}`,
        pt: `${lng},${lat},pm2rdm`,
    })

    return (
        <Link
            href={buildYandexMapsUrl(lat, lng)}
            className="block overflow-hidden rounded-lg shadow"
            target="_blank"
            rel="noopener noreferrer"
        >
            <Image
                src={`https://static-maps.yandex.ru/1.x/?${imageParams.toString()}`}
                alt={`${name} на карте`}
                width={MAP_SIZE}
                height={MAP_SIZE}
                loading="lazy"
                className="aspect-square w-full object-cover"
            />
        </Link>
    )
}
