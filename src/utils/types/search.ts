import { ComedianBase, GroupBase, OwnDateMark, PaginatedResponse } from '@/utils/types/common'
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

// Cards of the search page show whether the signed-in user is subscribed
export type SearchComedian = ComedianBase & {
    comedianSubscriptions?: OwnDateMark[]
}

export type SearchGroup = GroupBase & {
    groupSubscriptions?: OwnDateMark[]
}
