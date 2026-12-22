import { getUserData } from '@/services/user/user'
import { withAuth } from '@/utils/supertokens/with-auth'

import { HeaderDesktop } from './header-desktop/header-desktop'
import { HeaderMobile } from './header-mobile/header-mobile'

export const Header = async () => {
    return (
        <header className="sticky top-0 z-40 bg-gray-950" data-nosnippet>
            {await withAuth({
                getAuthData: getUserData,
                render: ({ isAuth, data }) => (
                    <>
                        <div className="wrapper h-14 lg:hidden">
                            <HeaderMobile username={data?.username ?? null} isAuth={isAuth} />
                        </div>

                        <div className="wrapper hidden h-16 lg:block">
                            <HeaderDesktop username={data?.username ?? null} isAuth={isAuth} />
                        </div>
                    </>
                ),
            })}
        </header>
    )
}
