import { ContentType } from '@/utils/enums/common'

import { ContentBlockDate } from './content-block-date'
import { ContentBlockDuration } from './content-block-duration'
import { ContentBlockType } from './content-block-type'

type ContentBlockMetaProps = {
    type: ContentType
    year: number
    duration: number | null
}

export const ContentBlockMeta = ({ type, year, duration }: ContentBlockMetaProps) => {
    return (
        <div className="flex items-center gap-x-2">
            <div className="flex items-center gap-x-1">
                <ContentBlockType type={type} />
                <ContentBlockDate type={type} year={year} />
            </div>

            {duration ? <ContentBlockDuration duration={duration} /> : null}
        </div>
    )
}
