import { ContentType } from '@/utils/enums/common'

import { ContentManyControlsFilter } from './content-many-controls-filter'
import { ContentManyControlsRandomPick } from './content-many-controls-random-pick'
import { ContentManyControlsSort } from './content-many-controls-sort'

type ContentManyControlsProps = {
    currentYear: number
    type?: ContentType
    isAuth: boolean
}

export const ContentManyControls = ({ currentYear, type, isAuth }: ContentManyControlsProps) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-4 sm:gap-x-6">
                <ContentManyControlsFilter currentYear={currentYear} isAuth={isAuth} />
                <ContentManyControlsRandomPick type={type} isAuth={isAuth} />
            </div>
            <ContentManyControlsSort />
        </div>
    )
}
