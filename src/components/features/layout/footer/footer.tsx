import classNames from 'classnames'
import { MailIcon } from 'lucide-react'

import Link from 'next/link'

import { InstallPWAButton } from '@/components/features/common/install-pwa-button'
import { SiteLogo } from '@/components/features/common/site-logo'
import { SITE_NAME } from '@/utils/constants'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'
import { SettingsEntity } from '@/utils/types/settings'

import { FooterSocialLinks } from './footer-social-links'
import { FooterSubmitContent } from './footer-submit-content'

const LINK_CLASS_NAME =
    'text-sm text-gray-400 transition-colors hover:text-white focus-visible:text-white focus-visible:underline focus-visible:outline-none'

type FooterLink = {
    label: string
    href: string
}

type FooterSection = {
    title: string
    links: FooterLink[]
}

type FooterProps = {
    settings: SettingsEntity
    isAuth: boolean
}

export const Footer = ({ settings, isAuth }: FooterProps) => {
    const sections = buildFooterSections(settings.topSpecials.years)

    return (
        <footer className="bg-gray-950 text-gray-400" data-nosnippet>
            <FooterSubmitContent isAuth={isAuth} />

            <div className="wrapper py-10 lg:py-14">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] lg:gap-x-12">
                    <div className="col-span-2 space-y-5 sm:col-span-3 lg:col-span-1">
                        {/* The logo fills its parent's height, as in the header */}
                        <div className="h-7">
                            <SiteLogo iconSize={28} />
                        </div>
                        <p className="max-w-80 text-sm leading-relaxed">
                            Лучшие стендапы и&nbsp;популярные шоу с&nbsp;оценками, рецензиями и&nbsp;Вашей персональной
                            историей просмотров.
                        </p>
                        <a
                            href={`mailto:${settings.supportEmail}`}
                            className={classNames(LINK_CLASS_NAME, 'flex w-fit items-center gap-x-2')}
                        >
                            <MailIcon size={16} aria-hidden />
                            {settings.supportEmail}
                        </a>
                        <FooterSocialLinks />
                        <InstallPWAButton width={135} height={40} />
                    </div>

                    {sections.map(section => (
                        <nav key={`footer-section-${section.title}`} aria-label={section.title} className="space-y-4">
                            <h2 className="text-sm font-semibold text-white">{section.title}</h2>
                            <ul className="space-y-3">
                                {section.links.map(link => (
                                    <li key={`footer-link-${link.href}`}>
                                        <Link href={link.href} className={LINK_CLASS_NAME}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div className="mt-12 flex flex-col gap-y-4 border-t border-gray-800 pt-6 text-xs text-gray-500 lg:mt-14 lg:flex-row lg:items-start lg:justify-between lg:gap-x-12">
                    <div className="space-y-2">
                        <div className="flex items-center gap-x-3 text-sm text-gray-400">
                            <span>
                                &copy;&nbsp;2025–{settings.currentYear} {SITE_NAME}
                            </span>
                            <span className="rounded border border-gray-700 px-1.5 py-0.5 text-xs leading-none text-gray-400">
                                18+
                            </span>
                        </div>
                        <p>* Министерством юстиции РФ признан иностранным агентом</p>
                    </div>

                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        <li>
                            <Link href="/legal/terms-of-use" className={LINK_CLASS_NAME}>
                                Пользовательское соглашение
                            </Link>
                        </li>
                        <li>
                            <Link href="/legal/privacy-policy" className={LINK_CLASS_NAME}>
                                Политика конфиденциальности
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

const buildFooterSections = (topSpecialYears: number[]): FooterSection[] => {
    return [
        {
            title: 'Контент',
            links: [
                { label: 'Все выступления', href: '/content' },
                ...topSpecialYears.map(year => ({ label: `Топ спешлов ${year}`, href: buildTopSpecialUrl(year) })),
                { label: 'Топ за всё время', href: buildTopSpecialUrl() },
            ],
        },
        {
            title: 'Комики',
            links: [
                { label: 'Все комики', href: '/comedians' },
                { label: 'Группы комиков', href: '/comedians/groups' },
            ],
        },
        {
            title: 'О проекте',
            links: [
                { label: 'Кто мы', href: '/about' },
                { label: 'Форматы контента', href: '/blog/content-formats' },
                { label: 'Вопросы и ответы', href: '/faq' },
                { label: 'Блог', href: '/blog' },
            ],
        },
    ]
}
