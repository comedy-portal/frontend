import { ContentType } from '@/utils/enums/common'
import {
    ComedianBase,
    EntityMetaInfo,
    GroupBase,
    ImageEntity,
    OwnDateMark,
    OwnReview,
    PlatformLink,
    RatingDetails,
    RatingSummary,
} from '@/utils/types/common'

export type ContentPreview = {
    id: number
    name: string
    type: ContentType
    year: number
    month: number | null
    duration: number | null
    metaInfo: EntityMetaInfo | null
    rating: RatingSummary | null
    contentImages: ImageEntity[]
    reviews?: OwnReview[]
    watchlists?: OwnDateMark[]
}

// A content card in lists: the watchlist omits `metaInfo`
export type ContentListItem = Omit<ContentPreview, 'metaInfo'> & {
    metaInfo?: EntityMetaInfo | null
}

export type ContentEntity = ContentPreview & {
    group: GroupBase | null
    comedians: ComedianBase[]
    awards: { name: string }[]
    createdAt: string
    updatedAt: string
}

// The page of one content
export type ContentDetailsEntity = Omit<ContentEntity, 'rating'> & {
    rating: RatingDetails | null
}

// What the cover of the content does: plays the video in its place or leads to the other sites (no links, no button)
export type ContentPlayback = { type: 'player'; embedUrl: string } | { type: 'links'; links: PlatformLink[] }
