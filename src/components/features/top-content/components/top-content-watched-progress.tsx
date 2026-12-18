import classNames from 'classnames'

type TopContentWatchedProgressProps = {
    total: number
    watchedCount: number
}

export const TopContentWatchedProgress = ({ total, watchedCount }: TopContentWatchedProgressProps) => {
    const progress = total > 0 ? (watchedCount / total) * 100 : 0

    return (
        <div className="space-y-1">
            <div className="text-xs text-gray-500 uppercase">
                Просмотрено {watchedCount} из {total}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-lg bg-gray-300">
                <div
                    className={classNames('h-full transition-all duration-500', getProgressColorClass(progress))}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    )
}

const getProgressColorClass = (progress: number) => {
    if (progress <= 33) {
        return 'bg-red-400'
    }

    if (progress <= 66) {
        return 'bg-yellow-400'
    }

    return 'bg-green-400'
}
