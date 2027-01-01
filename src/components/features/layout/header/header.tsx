import { getUserData } from '@/services/user/user'
import { withAuth } from '@/utils/supertokens/with-auth'

import { HeaderNameOffer } from './components/header-name-offer'
import { HeaderDesktop } from './header-desktop/header-desktop'
import { HeaderMobile } from './header-mobile/header-mobile'

export const Header = async () => {
    // Some browsers on iOS (the one inside Telegram) show the page under their translucent top bar, above the sticky header.
    // The `before` block continues the header up there, so the scrolled content is not visible over it
    return (
        <header
            className="sticky top-0 z-40 bg-gray-950 before:absolute before:inset-x-0 before:bottom-full before:h-40 before:bg-gray-950"
            data-nosnippet
        >
            {await withAuth({
                getAuthData: getUserData,
                render: ({ data, isAuth, isRefreshing }) => (
                    <>
                        <div className="wrapper h-14 lg:hidden">
                            <HeaderMobile
                                username={data?.username ?? null}
                                isAuth={isAuth}
                                isUserLoading={isRefreshing}
                            />
                        </div>

                        <div className="wrapper hidden h-16 lg:block">
                            <HeaderDesktop
                                username={data?.username ?? null}
                                name={data?.name ?? null}
                                isAuth={isAuth}
                                isUserLoading={isRefreshing}
                            />
                        </div>

                        {data && !data.isNameOffered ? <HeaderNameOffer username={data.username} /> : null}
                    </>
                ),
            })}
        </header>
    )
}
