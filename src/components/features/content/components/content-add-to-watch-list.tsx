'use client'

import { BookmarkIcon } from 'lucide-react'

import { Button } from '@/components/ui/forms/button'
import { useToggleWatchlist } from '@/utils/hooks/use-toggle-watchlist'

type ContentAddToWatchListProps = {
    contentId: number
    isAuth: boolean
    isInWatchlist: boolean
}

export const ContentAddToWatchList = ({ contentId, isAuth, isInWatchlist }: ContentAddToWatchListProps) => {
    const { toggleWatchlist, isToggling } = useToggleWatchlist({ contentId, isAuth, isInWatchlist })

    return (
        <Button
            size="lg"
            variant="outline"
            aria-pressed={isInWatchlist}
            disabled={isToggling}
            className="flex items-center justify-center gap-x-2"
            onClick={toggleWatchlist}
        >
            <BookmarkIcon
                size={24}
                strokeWidth={1.5}
                stroke="currentColor"
                fill={isInWatchlist ? 'currentColor' : 'none'}
            />
            {isInWatchlist ? 'В списке просмотра' : 'Смотреть позже'}
        </Button>
    )
}
