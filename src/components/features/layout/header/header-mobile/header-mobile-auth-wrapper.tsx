import { getUserData } from '@/services/user/user'
import { withAuth } from '@/utils/supertokens/with-auth'

import { HeaderMobile } from './header-mobile'

export const HeaderMobileAuthWrapper = async () => {
    return withAuth({
        getAuthData: getUserData,
        render: ({ isAuth, data }) => <HeaderMobile username={data?.username ?? null} isAuth={isAuth} />,
    })
}
