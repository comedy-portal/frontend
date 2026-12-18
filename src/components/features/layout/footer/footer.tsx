import Link from 'next/link'

import { InstallPWAButton } from '@/components/features/common/install-pwa-button'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'
import { SettingsEntity } from '@/utils/types/settings'

import { FooterSubmitContent } from './footer-submit-content'

type FooterProps = {
    settings: SettingsEntity
    isAuth: boolean
}

export const Footer = ({ settings, isAuth }: FooterProps) => {
    return (
        <footer className="bg-gray-950 text-gray-300" data-nosnippet>
            <div className="wrapper flex flex-col justify-between gap-x-12 gap-y-6 py-10 lg:flex-row">
                <section className="space-y-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-x-2">
                            <p className="text-white">
                                &copy;&nbsp;2025&nbsp;-&nbsp;{settings.currentYear}&nbsp;Камеди&nbsp;Портал
                            </p>
                            <div className="text-sm text-gray-500">18+</div>
                        </div>
                        <div className="text-sm">
                            <p>Лучшие стендапы и популярные шоу.</p>
                            <p>С оценками, рецензиями и Вашей персональной историей просмотров.</p>
                        </div>
                        <div className="text-xs lg:text-left">
                            * Министерством юстиции РФ признан иностранным агентом
                        </div>
                    </div>
                    <InstallPWAButton width={135} height={40} />
                </section>
                <div className="flex flex-col gap-x-12 gap-y-6 md:flex-row">
                    <section className="space-y-2">
                        <p className="font-bold text-white">О проекте</p>
                        <ul>
                            <li>
                                <Link href="/about" className="text-sm hover:text-white">
                                    Кто мы?
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog/content-formats" className="text-sm hover:text-white">
                                    Разбираемся в форматах
                                </Link>
                            </li>
                            <li>
                                <Link href="/faq" className="text-sm hover:text-white">
                                    Вопросы и ответы
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-sm hover:text-white">
                                    Блог
                                </Link>
                            </li>
                            <li>
                                <Link href="/legal/terms-of-use" className="text-sm hover:text-white">
                                    Правила и политики
                                </Link>
                            </li>
                            <li>
                                <Link href={`mailto:${settings.supportEmail}`} className="text-sm hover:text-white">
                                    Свяжитесь с нами
                                </Link>
                            </li>
                        </ul>
                    </section>
                    <section className="space-y-2">
                        <p className="font-bold text-white">Контент</p>
                        <ul>
                            <li>
                                <Link href="/content" className="text-sm hover:text-white">
                                    Все выступления
                                </Link>
                            </li>
                            {settings.topSpecials.years.map(year => (
                                <li key={`footer-top-special-${year}`}>
                                    <Link href={buildTopSpecialUrl(year)} className="text-sm hover:text-white">
                                        Топ спешлов за {year} год
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href={buildTopSpecialUrl()} className="text-sm hover:text-white">
                                    Топ спешлов за всё время
                                </Link>
                            </li>
                            <li>
                                <FooterSubmitContent isAuth={isAuth} />
                            </li>
                        </ul>
                    </section>
                    <section className="space-y-2">
                        <p className="font-bold text-white">Комики</p>
                        <ul>
                            <li>
                                <Link href="/comedians" className="text-sm hover:text-white">
                                    Все комики
                                </Link>
                            </li>
                            <li>
                                <Link href="/comedians/groups" className="text-sm hover:text-white">
                                    Группы комиков
                                </Link>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </footer>
    )
}
