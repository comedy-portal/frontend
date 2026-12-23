import { ComediansFeed } from './components/comedians-feed'

type ComediansProps = {
    isAuth: boolean
}

export const Comedians = ({ isAuth }: ComediansProps) => {
    return <ComediansFeed isAuth={isAuth} />
}
