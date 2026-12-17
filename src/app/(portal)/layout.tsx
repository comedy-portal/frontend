import { CookieBanner } from '@/components/features/common/cookie-banner'
import { ScrollToTopButton } from '@/components/features/common/scroll-to-top-button'
import { TelegramBanner } from '@/components/features/common/telegram-banner'
import { TripadvancerBanner } from '@/components/features/common/tripadvancer-banner'
import { FooterAuthWrapper } from '@/components/features/layout/footer/footer-auth-wrapper'
import { Header } from '@/components/features/layout/header/header'

export default function PortalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="flex min-h-full flex-col">
            <TripadvancerBanner />
            <Header />
            <main className="flex-1">{children}</main>
            <TelegramBanner />
            <FooterAuthWrapper />
            <ScrollToTopButton />
            <CookieBanner />
        </div>
    )
}
