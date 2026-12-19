import { ComedianBase, GroupBase, PaginatedResponse } from '@/utils/types/common'
import { ContentEntity } from '@/utils/types/content'

export type SearchContentItem = Pick<
    ContentEntity,
    'id' | 'name' | 'type' | 'year' | 'rating' | 'comedians' | 'group' | 'contentImages'
>

// The first results of every type with the count of all of them
export type SearchResult = {
    content: PaginatedResponse<SearchContentItem>
    comedians: PaginatedResponse<ComedianBase>
    groups: PaginatedResponse<GroupBase>
}
