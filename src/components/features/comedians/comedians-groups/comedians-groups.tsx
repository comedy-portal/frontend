import { ComediansGroupsFeed } from './components/comedians-groups-feed'

type ComediansGroupsProps = {
    isAuth: boolean
}

export const ComediansGroups = ({ isAuth }: ComediansGroupsProps) => {
    return <ComediansGroupsFeed isAuth={isAuth} />
}
