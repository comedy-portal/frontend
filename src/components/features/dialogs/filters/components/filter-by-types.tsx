import classNames from 'classnames'

import { contentTypesDict } from '@/utils/dict/content-types'
import { ContentType } from '@/utils/enums/common'

type FilterByTypesProps = {
    value: ContentType[]
    onChange: (value: ContentType[]) => void
}

export const FilterByTypes = ({ value, onChange }: FilterByTypesProps) => {
    const handleToggleType = (type: ContentType) => {
        onChange(value.includes(type) ? value.filter(item => item !== type) : [...value, type])
    }

    return (
        <div className="flex flex-col gap-y-2">
            <div className="text-sm font-semibold">По типу контента:</div>
            <div className="flex flex-wrap gap-2">
                {contentTypesDict.map(contentType => {
                    const isActive = value.includes(contentType.slug)

                    return (
                        <button
                            key={`filter-by-types-item-${contentType.slug}`}
                            type="button"
                            aria-pressed={isActive}
                            className={classNames(
                                'cursor-pointer rounded px-3 py-1 text-xs',
                                isActive
                                    ? 'bg-gray-500 text-white'
                                    : 'bg-gray-200 text-gray-500 hover:bg-gray-500 hover:text-white',
                            )}
                            onClick={() => handleToggleType(contentType.slug)}
                        >
                            {contentType.label}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
