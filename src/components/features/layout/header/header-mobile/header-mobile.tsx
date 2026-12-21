'use client'

import { useState } from 'react'

import { MenuIcon, SearchIcon } from 'lucide-react'

import { SiteLogo } from '@/components/features/common/site-logo'

import { HeaderLogin } from '../components/header-login'
import { HeaderNotificationsBell } from '../components/header-notifications-bell'
import { HeaderMobileMenu } from './components/header-mobile-menu'
import { HeaderMobileSearch } from './components/header-mobile-search'

// Smaller on 320px screens, where three buttons do not fit next to the logo
const BUTTON_CLASS_NAME =
    'flex size-8 min-[360px]:size-9 cursor-pointer items-center justify-center rounded-lg text-gray-300'

type HeaderMobileProps = {
    username: string | null
    isAuth: boolean
}

export const HeaderMobile = ({ username, isAuth }: HeaderMobileProps) => {
    const [openedPanel, setOpenedPanel] = useState<'menu' | 'search' | null>(null)

    const handleOpenMenu = () => {
        setOpenedPanel('menu')
    }

    const handleOpenSearch = () => {
        setOpenedPanel('search')
    }

    const handleClosePanel = () => {
        setOpenedPanel(null)
    }

    return (
        <div className="flex h-full items-center justify-between">
            <SiteLogo iconSize={28} />

            {/* The negative margin puts the last icon, not its touch area, on the edge of the content */}
            <div className="-mr-1.5 flex items-center sm:gap-x-2">
                <button type="button" aria-label="Поиск" className={BUTTON_CLASS_NAME} onClick={handleOpenSearch}>
                    <SearchIcon size={22} />
                </button>

                {isAuth && username ? <HeaderNotificationsBell /> : <HeaderLogin className="hidden sm:block" />}

                <button type="button" aria-label="Открыть меню" className={BUTTON_CLASS_NAME} onClick={handleOpenMenu}>
                    <MenuIcon />
                </button>
            </div>

            {openedPanel === 'menu' ? (
                <HeaderMobileMenu username={username} isAuth={isAuth} onClose={handleClosePanel} />
            ) : null}

            {openedPanel === 'search' ? <HeaderMobileSearch onClose={handleClosePanel} /> : null}
        </div>
    )
}
