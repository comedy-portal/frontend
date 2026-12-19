import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentBlockTypeProps = {
    type: ContentType
}

export const ContentBlockType = ({ type }: ContentBlockTypeProps) => {
    return (
        <Link
            href={buildContentTypeUrl(type)}
            className="inline-block rounded bg-gray-200 px-3 py-1 text-xs text-gray-500 hover:bg-gray-500 hover:text-white"
        >
            {getContentTypeLabel(type)}
        </Link>
    )
}
