import { LogOutIcon } from 'lucide-react'
import { useScrollLock } from 'usehooks-ts'

import { Search } from '@/components/features/common/search/search'
import { useSettings } from '@/components/providers/settings-provider'

import { HeaderLogin } from '../../components/header-login'
import { HeaderSignoutButton } from '../../components/header-signout-button'
import { buildHeaderNav, buildHeaderUserNav } from '../../utils/header-nav'
import { HeaderMobileMenuLink } from './header-mobile-menu-link'
import { HeaderMobileMenuSubmitContent } from './header-mobile-menu-submit-content'

type HeaderMobileMenuProps = {
    username: string | null
    isAuth: boolean
    isUserLoading: boolean
    onClose: () => void
}

export const HeaderMobileMenu = ({ username, isAuth, isUserLoading, onClose }: HeaderMobileMenuProps) => {
    const settings = useSettings()

    useScrollLock()

    return (
        <div className="wrapper absolute top-full right-0 left-0 flex h-screen flex-col gap-y-6 bg-gray-950 py-3">
            <div className="sm:hidden">
                <Search size="lg" onSelect={onClose} />
            </div>

            <nav aria-label="Разделы сайта" className="flex flex-col gap-y-4 text-sm text-gray-300">
                {buildHeaderNav(settings.topSpecials.featuredYear).map(item => (
                    <HeaderMobileMenuLink {...item} key={`header-mobile-nav-${item.href}`} onNavigate={onClose} />
                ))}
            </nav>

            <hr className="border-gray-700" />

            {isAuth && username ? (
                <>
                    <nav aria-label="Профиль" className="flex flex-col gap-y-4 text-sm text-gray-300">
                        {buildHeaderUserNav(username).map(item => (
                            <HeaderMobileMenuLink
                                {...item}
                                key={`header-mobile-user-nav-${item.href}`}
                                onNavigate={onClose}
                            />
                        ))}
                    </nav>

                    <hr className="border-gray-700" />

                    <div className="flex flex-col gap-y-4 text-sm text-gray-300">
                        <HeaderMobileMenuSubmitContent isAuth={isAuth} onClose={onClose} />
                        <HeaderSignoutButton
                            className="flex cursor-pointer items-center justify-between px-2 font-semibold"
                            onClose={onClose}
                        >
                            Выйти
                            <span className="text-gray-700">
                                <LogOutIcon size={20} />
                            </span>
                        </HeaderSignoutButton>
                    </div>
                </>
            ) : (
                <div className="flex flex-col gap-y-6 text-sm text-gray-300">
                    <HeaderMobileMenuSubmitContent isAuth={isAuth} onClose={onClose} />
                    {isUserLoading ? null : <HeaderLogin className="h-10" onOpen={onClose} />}
                </div>
            )}
        </div>
    )
}
