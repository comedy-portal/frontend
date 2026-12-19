import { formatDuration } from '@/utils/helpers/dates'

type ContentBlockDurationProps = {
    duration: number
}

// Units in words instead of a clock: «00:40» read as forty seconds
export const ContentBlockDuration = ({ duration }: ContentBlockDurationProps) => {
    return (
        <div title="Продолжительность" className="text-xs text-nowrap text-gray-500">
            {formatDuration(duration)}
        </div>
    )
}
