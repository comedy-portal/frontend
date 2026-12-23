import { ContentType } from '@/utils/enums/common'

import { ContentBlockDate } from './content-block-date'
import { ContentBlockDuration } from './content-block-duration'
import { ContentBlockType } from './content-block-type'

type ContentBlockMetaProps = {
    type: ContentType
    year: number
    duration: number | null
    shouldOpenInNewTab?: boolean
}

export const ContentBlockMeta = ({ type, year, duration, shouldOpenInNewTab }: ContentBlockMetaProps) => {
    return (
        <div className="flex min-w-0 items-center gap-x-1 text-sm text-gray-500">
            <ContentBlockType type={type} shouldOpenInNewTab={shouldOpenInNewTab} />
            <span aria-hidden="true">·</span>
            <ContentBlockDate type={type} year={year} shouldOpenInNewTab={shouldOpenInNewTab} />

            {duration ? (
                <>
                    <span aria-hidden="true">·</span>
                    <ContentBlockDuration duration={duration} />
                </>
            ) : null}
        </div>
    )
}
