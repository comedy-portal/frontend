import { ComedianBase, GroupBase } from '@/utils/types/common'
import { ContentListItem } from '@/utils/types/content'

export type WatchlistEntity = {
    id: number
    createdAt: string
    content: ContentListItem & {
        comedians: ComedianBase[]
        group: GroupBase | null
    }
}
