import { ClockIcon } from 'lucide-react'

type ContentBlockDurationProps = {
    duration: number
}

export const ContentBlockDuration = ({ duration }: ContentBlockDurationProps) => {
    return (
        <div className="flex items-center gap-x-1 text-xs text-nowrap text-gray-500">
            <ClockIcon size={20} />
            {formatClockDuration(duration)}
        </div>
    )
}

// 95 minutes -> "01:35"
const formatClockDuration = (duration: number): string => {
    const hours = Math.floor(duration / 60)
    const minutes = duration % 60

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}
