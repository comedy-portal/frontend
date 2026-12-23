import classNames from 'classnames'
import { BookmarkIcon } from 'lucide-react'

import { useToggleWatchlist } from '@/utils/hooks/use-toggle-watchlist'

type ContentBlockBookmarkProps = {
    contentId: number
    isAuth: boolean
    isInWatchlist: boolean
}

export const ContentBlockBookmark = ({ contentId, isAuth, isInWatchlist }: ContentBlockBookmarkProps) => {
    const { toggleWatchlist, isToggling } = useToggleWatchlist({ contentId, isAuth, isInWatchlist })

    return (
        <button
            type="button"
            aria-label={isInWatchlist ? 'Убрать из списка просмотра' : 'Смотреть позже'}
            aria-pressed={isInWatchlist}
            disabled={isToggling}
            className={classNames(
                'touch-area relative cursor-pointer hover:text-gray-950',
                isInWatchlist ? 'text-gray-700' : 'text-gray-400',
            )}
            onClick={toggleWatchlist}
        >
            <BookmarkIcon size={20} fill={isInWatchlist ? 'currentColor' : 'none'} />
        </button>
    )
}
