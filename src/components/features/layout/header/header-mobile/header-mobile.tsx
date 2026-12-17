'use client'

import { useState } from 'react'

import { MenuIcon, XIcon } from 'lucide-react'

import { HeaderNotificationsBell } from '../components/header-notifications-bell'
import { HeaderMobileLogo } from './components/header-mobile-logo'
import { HeaderMobileMenu } from './components/header-mobile-menu'

type HeaderMobileProps = {
    username: string | null
    isAuth: boolean
}

export const HeaderMobile = ({ username, isAuth }: HeaderMobileProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const handleOpenMenu = () => {
        setIsMenuOpen(true)
    }

    const handleCloseMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <div className="flex h-full items-center justify-between">
            <HeaderMobileLogo onNavigate={handleCloseMenu} />

            <div className="flex items-center gap-x-4">
                {isAuth && username ? <HeaderNotificationsBell onNavigate={handleCloseMenu} /> : null}

                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={isMenuOpen}
                    className="text-gray-300"
                    onClick={isMenuOpen ? handleCloseMenu : handleOpenMenu}
                >
                    {isMenuOpen ? <XIcon /> : <MenuIcon />}
                </button>

                {isMenuOpen ? <HeaderMobileMenu username={username} isAuth={isAuth} onClose={handleCloseMenu} /> : null}
            </div>
        </div>
    )
}
