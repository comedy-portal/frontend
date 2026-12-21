import classNames from 'classnames'
import { LogOutIcon, PlusIcon, XIcon } from 'lucide-react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { SiteLogo } from '@/components/features/common/site-logo'
import { useSettings } from '@/components/providers/settings-provider'
import { useOpenContentSubmit } from '@/utils/hooks/use-open-content-submit'

import { HeaderLogin } from '../../components/header-login'
import { HeaderSignoutButton } from '../../components/header-signout-button'
import { buildHeaderNav, buildHeaderUserNav, isHeaderNavItemActive } from '../../utils/header-nav'
import { HeaderMobilePanel } from './header-mobile-panel'

// The negative margin keeps the icons on the line of the logo while the active row has its padding
const ITEM_CLASS_NAME = '-mx-3 flex h-11 cursor-pointer items-center gap-x-3 rounded-lg px-3 font-semibold'

type HeaderMobileMenuProps = {
    username: string | null
    isAuth: boolean
    onClose: () => void
}

export const HeaderMobileMenu = ({ username, isAuth, onClose }: HeaderMobileMenuProps) => {
    const openContentSubmit = useOpenContentSubmit(isAuth)
    const pathname = usePathname()
    const settings = useSettings()

    const handleOpenContentSubmit = () => {
        onClose()
        openContentSubmit()
    }

    return (
        <HeaderMobilePanel label="Меню" onClose={onClose}>
            <div className="wrapper pb-6 text-white">
                <div className="flex h-14 items-center justify-between">
                    <SiteLogo iconSize={28} onNavigate={onClose} />

                    <button
                        type="button"
                        aria-label="Закрыть меню"
                        className="-mr-1.5 flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-300"
                        onClick={onClose}
                    >
                        <XIcon />
                    </button>
                </div>

                <nav aria-label="Разделы сайта" className="flex flex-col gap-y-1 pt-2">
                    {buildHeaderNav(settings.topSpecials.years).map(
                        ({ label, href, IconComponent, isHighlighted = false }) => {
                            const isActive = isHeaderNavItemActive(href, pathname)

                            return (
                                <Link
                                    key={`header-mobile-nav-${href}`}
                                    href={href}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={classNames(
                                        ITEM_CLASS_NAME,
                                        isActive ? 'bg-gray-800' : null,
                                        isHighlighted ? 'text-top' : null,
                                    )}
                                    onClick={onClose}
                                >
                                    <IconComponent
                                        size={20}
                                        className={isHighlighted ? undefined : 'text-gray-400'}
                                        aria-hidden
                                    />
                                    {label}
                                </Link>
                            )
                        },
                    )}

                    <button type="button" className={ITEM_CLASS_NAME} onClick={handleOpenContentSubmit}>
                        <PlusIcon size={20} className="text-gray-400" aria-hidden />
                        Предложить контент
                    </button>
                </nav>

                <hr className="my-4 border-gray-800" />

                {isAuth && username ? (
                    <>
                        <div className="flex items-center gap-x-3 pb-2 font-semibold">
                            <span
                                aria-hidden
                                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-700 text-sm uppercase"
                            >
                                {username.charAt(0)}
                            </span>
                            <span className="min-w-0 truncate">{username}</span>
                        </div>

                        <nav aria-label="Профиль" className="flex flex-col gap-y-1">
                            {buildHeaderUserNav(username).map(({ label, href, IconComponent }) => (
                                <Link
                                    key={`header-mobile-user-nav-${href}`}
                                    href={href}
                                    className={ITEM_CLASS_NAME}
                                    onClick={onClose}
                                >
                                    <IconComponent size={20} className="text-gray-400" aria-hidden />
                                    {label}
                                </Link>
                            ))}

                            <HeaderSignoutButton className={ITEM_CLASS_NAME} onClose={onClose}>
                                <LogOutIcon size={20} className="text-gray-400" aria-hidden />
                                Выйти
                            </HeaderSignoutButton>
                        </nav>
                    </>
                ) : (
                    <HeaderLogin className="h-12 w-full" onOpen={onClose} />
                )}
            </div>
        </HeaderMobilePanel>
    )
}
