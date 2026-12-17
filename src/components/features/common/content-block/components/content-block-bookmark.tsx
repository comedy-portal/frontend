'use client'

import classNames from 'classnames'
import { BookmarkIcon } from 'lucide-react'

import { useToast } from '@/components/providers/toast-provider'
import { useToggleWatchlist } from '@/utils/hooks/use-toggle-watchlist'

type ContentBlockBookmarkProps = {
    name: string
    contentId: number
    isAuth: boolean
    isInWatchlist: boolean
}

export const ContentBlockBookmark = ({ name, contentId, isAuth, isInWatchlist }: ContentBlockBookmarkProps) => {
    const toast = useToast()

    const handleShowWatchlistToast = (isAdded: boolean) => {
        toast.success(name, isAdded ? 'Добавлен в список просмотра' : 'Удален из списка просмотра')
    }

    const { toggleWatchlist, isToggling } = useToggleWatchlist({
        contentId,
        isAuth,
        isInWatchlist,
        onSuccess: handleShowWatchlistToast,
    })

    return (
        <button
            type="button"
            aria-label={isInWatchlist ? 'Убрать из списка просмотра' : 'Смотреть позже'}
            aria-pressed={isInWatchlist}
            disabled={isToggling}
            className={classNames(
                'cursor-pointer hover:text-gray-950',
                isInWatchlist ? 'text-gray-700' : 'text-gray-300',
            )}
            onClick={toggleWatchlist}
        >
            <BookmarkIcon size={20} fill={isInWatchlist ? 'currentColor' : 'none'} />
        </button>
    )
}
