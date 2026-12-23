import { UserWatchlistsControlsFilter } from './user-watchlists-controls-filter'
import { UserWatchlistsControlsRandomPick } from './user-watchlists-controls-random-pick'
import { UserWatchlistsControlsSort } from './user-watchlists-controls-sort'

type UserWatchlistsControlsProps = {
    username: string
    currentYear: number
}

export const UserWatchlistsControls = ({ username, currentYear }: UserWatchlistsControlsProps) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-4 sm:gap-x-6">
                <UserWatchlistsControlsFilter currentYear={currentYear} />
                <UserWatchlistsControlsRandomPick username={username} />
            </div>
            <UserWatchlistsControlsSort />
        </div>
    )
}
