import { ComedianBase, EntityMetaInfo, GroupBase, ImageEntity, OwnDateMark } from '@/utils/types/common'
import { ContentPreview } from '@/utils/types/content'

export type ComedianEntity = ComedianBase & {
    birthDay: string | null
    metaInfo: (EntityMetaInfo & { bio: string | null }) | null
    groups: GroupBase[]
    comedianImages: ImageEntity[]
    createdAt: string
    updatedAt: string
}

// A comedian's page: the groups come with their images
export type ComedianDetailsEntity = Omit<ComedianEntity, 'groups'> & {
    groups: (GroupBase & { groupImages: ImageEntity[] })[]
    content: ContentPreview[]
    comedianSubscriptions?: OwnDateMark[]
}
