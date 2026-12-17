import { ComedianBase, GroupBase, ImageEntity } from '@/utils/types/common'
import { ContentEntity } from '@/utils/types/content'
import { VenueEntity } from '@/utils/types/venues'

export type SearchResult = {
    comedians: Omit<ComedianBase, 'id'>[]
    content: (Pick<ContentEntity, 'id' | 'name' | 'type' | 'year' | 'rating'> & {
        contentImages: Pick<ImageEntity, 'id' | 'url'>[]
    })[]
    groups: Omit<GroupBase, 'id'>[]
    venues: Pick<VenueEntity, 'name' | 'slug' | 'city' | 'address'>[]
}
