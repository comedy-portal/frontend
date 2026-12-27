import Image from 'next/image'
import Link from 'next/link'

import { InstallPWAButton } from '@/components/features/common/install-pwa-button'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const pwaArticle: BlogArticle = {
    slug: 'pwa',
    date: '2026-01-17',

    preview: {
        title: 'Установите Камеди Портал на смартфон или компьютер',
        description: 'Камеди Портал можно установить на iPhone, Android или компьютер и открывать как обычное приложение. Пошаговая инструкция для Safari и Chrome.',
    },

    metadata: {
        title: 'Установите Камеди Портал на смартфон или компьютер',
        description: 'Камеди Портал можно установить на iPhone, Android или компьютер и открывать как обычное приложение. Пошаговая инструкция для Safari и Chrome.',
        keywords: [
            'pwa',
            'progressive web app',
            'установка приложения',
            'камеди портал',
            'стендап приложение',
            'скачать камеди портал',
            'камеди портал на смартфоне',
            'камеди портал на компьютере',
            'установка камеди портал',
            'как установить камеди портал',
            'комедийные шоу приложение',
            'смотреть стендап приложение',
        ],
    },

    title: 'Установите Камеди Портал на смартфон или компьютер',
    content: (
        <>
            <p>
                <strong>Камеди Портал</strong> можно установить на&nbsp;телефон, планшет или компьютер
                и&nbsp;открывать как обычное приложение. Искать его в&nbsp;App Store или Google Play не&nbsp;нужно,
                всё делается прямо из&nbsp;браузера за&nbsp;пару нажатий.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Что это даёт</h2>
                <p>
                    Сайт поддерживает технологию <strong>PWA (Progressive Web App)</strong>. Благодаря
                    ей&nbsp;он&nbsp;получает собственную иконку и&nbsp;открывается в&nbsp;отдельном окне, без
                    адресной строки и&nbsp;лишних вкладок. Внутри всё то&nbsp;же самое, что и&nbsp;в&nbsp;браузере,
                    с&nbsp;Вашими оценками, избранным и&nbsp;подписками.
                </p>
                <p>
                    Обновлять такое приложение не&nbsp;нужно, в&nbsp;нём всегда последняя версия сайта.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Самый быстрый способ</h2>
                <p>
                    Если Ваш браузер умеет устанавливать сайты сам, внизу каждой страницы появляется
                    кнопка <strong>«Установить приложение»</strong>. Нажмите её&nbsp;и&nbsp;подтвердите установку.
                    На&nbsp;iPhone и&nbsp;iPad кнопка подскажет, что выбрать в&nbsp;меню браузера.
                </p>
                <InstallPWAButton width={200} height={60} />
                <p>
                    Кнопки нет? Тогда установите приложение вручную, это тоже недолго.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как установить вручную</h2>
                <div className="flex items-center space-x-4">
                    <div className="hidden w-1/3 shrink-0 sm:block">
                        <Image
                            src="/images/screenshots/mobile/content-many.png"
                            alt="Каталог Камеди Портал на экране телефона"
                            width={800}
                            height={1576}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold">iPhone и&nbsp;iPad, браузер Safari</h3>
                        <ol className="list-decimal space-y-2 sm:pl-12 pl-8">
                            <li>Откройте Камеди Портал в&nbsp;Safari.</li>
                            <li>Нажмите «Поделиться», это квадрат со&nbsp;стрелкой вверх. Если его не&nbsp;видно,
                            сначала откройте меню с&nbsp;тремя точками.</li>
                            <li>Прокрутите список и&nbsp;выберите «На&nbsp;экран „Домой“».</li>
                            <li>Нажмите «Добавить», и&nbsp;иконка появится среди Ваших приложений.</li>
                        </ol>

                        <h3 className="font-semibold">Android, браузер Chrome</h3>
                        <ol className="list-decimal space-y-2 sm:pl-12 pl-8">
                            <li>Откройте Камеди Портал в&nbsp;Chrome.</li>
                            <li>Нажмите на&nbsp;три точки в&nbsp;правом верхнем углу.</li>
                            <li>Выберите «Установить приложение» или «Добавить на&nbsp;главный экран».</li>
                            <li>Подтвердите установку, и&nbsp;иконка появится на&nbsp;главном экране.</li>
                        </ol>

                        <h3 className="font-semibold">Компьютер, браузер Chrome</h3>
                        <ol className="list-decimal space-y-2 sm:pl-12 pl-8">
                            <li>Откройте Камеди Портал в&nbsp;Chrome.</li>
                            <li>Нажмите на&nbsp;значок установки в&nbsp;правой части адресной строки. Если его нет,
                            откройте меню с&nbsp;тремя точками и&nbsp;найдите там установку страницы как
                            приложения.</li>
                            <li>Подтвердите установку.</li>
                        </ol>

                        <h3 className="font-semibold">Mac, браузер Safari</h3>
                        <ol className="list-decimal space-y-2 sm:pl-12 pl-8">
                            <li>Откройте Камеди Портал в&nbsp;Safari. Понадобится macOS Sonoma или новее.</li>
                            <li>В&nbsp;меню «Файл» выберите «Добавить в&nbsp;Dock».</li>
                            <li>Нажмите «Добавить».</li>
                        </ol>
                    </div>
                </div>
            </section>

            <p>
                Если что-то&nbsp;не&nbsp;получилось или есть идея, как сделать приложение
                удобнее, <Link href="mailto:comedyportal.team@gmail.com" className="link">напишите нам</Link>.
            </p>
        </>
    ),
}
