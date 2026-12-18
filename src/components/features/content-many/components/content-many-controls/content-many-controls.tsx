import { ContentManyControlsFilter } from './content-many-controls-filter'
import { ContentManyControlsSort } from './content-many-controls-sort'

type ContentManyControlsProps = {
    currentYear: number
}

export const ContentManyControls = ({ currentYear }: ContentManyControlsProps) => {
    return (
        <div className="flex items-center justify-between">
            <ContentManyControlsFilter currentYear={currentYear} />
            <ContentManyControlsSort />
        </div>
    )
}
