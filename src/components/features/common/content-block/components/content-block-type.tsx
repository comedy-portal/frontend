import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentBlockTypeProps = {
    type: ContentType
}

export const ContentBlockType = ({ type }: ContentBlockTypeProps) => {
    return (
        <Link href={buildContentTypeUrl(type)} className="truncate py-0.5 hover:text-gray-950">
            {getContentTypeLabel(type)}
        </Link>
    )
}
