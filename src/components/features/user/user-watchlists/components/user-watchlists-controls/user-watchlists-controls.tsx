import { UserWatchlistsControlsFilter } from './user-watchlists-controls-filter'
import { UserWatchlistsControlsRandomPick } from './user-watchlists-controls-random-pick'
import { UserWatchlistsControlsSort } from './user-watchlists-controls-sort'

type UserWatchlistsControlsProps = {
    username: string
    currentYear: number
    isAuth: boolean
}

export const UserWatchlistsControls = ({ username, currentYear, isAuth }: UserWatchlistsControlsProps) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-4 sm:gap-x-6">
                <UserWatchlistsControlsFilter currentYear={currentYear} />
                <UserWatchlistsControlsRandomPick username={username} isAuth={isAuth} />
            </div>
            <UserWatchlistsControlsSort />
        </div>
    )
}
