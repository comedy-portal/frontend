import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentBlockDateProps = {
    type: ContentType
    year: number
}

export const ContentBlockDate = ({ type, year }: ContentBlockDateProps) => {
    return (
        <Link
            href={`${buildContentTypeUrl(type)}?min_year=${year}&max_year=${year}`}
            className="inline-block rounded bg-gray-200 px-3 py-1 text-xs text-gray-500 hover:bg-gray-500 hover:text-white"
        >
            {year}
        </Link>
    )
}
