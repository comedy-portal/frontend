import { ImageEntity, PlatformLink } from '@/utils/types/common'

export type VenueEntity = {
    id: number
    name: string
    description: string
    slug: string
    city: string
    address: string
    lat: number
    lng: number
    metaInfo: { links: PlatformLink[] } | null
    venueImages: ImageEntity[]
    createdAt: string
    updatedAt: string
}
