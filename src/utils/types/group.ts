import { ComedianBase, EntityMetaInfo, GroupBase, ImageEntity, OwnDateMark } from '@/utils/types/common'
import { ContentPreview } from '@/utils/types/content'

export type GroupEntity = GroupBase & {
    metaInfo: EntityMetaInfo
    content: ContentPreview[] | null
    comedians: ComedianBase[]
    groupImages: ImageEntity[]
    groupSubscriptions?: OwnDateMark[]
    createdAt: Date
    updatedAt: Date
}
