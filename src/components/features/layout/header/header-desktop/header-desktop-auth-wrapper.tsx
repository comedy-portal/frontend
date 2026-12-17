import { getUserData } from '@/services/user/user'
import { withAuth } from '@/utils/supertokens/with-auth'

import { HeaderDesktop } from './header-desktop'

export const HeaderDesktopAuthWrapper = async () => {
    return withAuth({
        getAuthData: getUserData,
        render: ({ isAuth, data }) => <HeaderDesktop username={data?.username ?? null} isAuth={isAuth} />,
    })
}
