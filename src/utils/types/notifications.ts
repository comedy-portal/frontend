import { ContentType } from '@/utils/enums/common'
import { ComedianBase, GroupBase, ImageEntity, OwnDateMark } from '@/utils/types/common'

export type NotificationContent = {
    id: number
    name: string
    year: number
    type: ContentType
    contentImages: ImageEntity[]
    comedians: ComedianBase[]
    group: GroupBase | null
    watchlists?: OwnDateMark[]
}

export type NotificationEntity = {
    id: number
    type: 'CONTENT_PUBLISHED'
    isNew: boolean
    createdAt: string
    content: NotificationContent | null
}
