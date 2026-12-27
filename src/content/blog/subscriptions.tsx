import Image from 'next/image'
import Link from 'next/link'

import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const subscriptionsArticle: BlogArticle = {
    slug: 'subscriptions',
    date: '2025-12-04',

    preview: {
        title: 'Подписка на комиков и группы',
        description: 'Подпишитесь на любимых комиков и группы на Камеди Портал и получайте уведомления о новых концертах и шоу. Рассказываем, как это сделать и где искать уведомления.',
    },

    metadata: {
        title: 'Подписка на комиков и группы, чтобы ничего не пропускать',
        description: 'Подпишитесь на любимых комиков и группы на Камеди Портал и получайте уведомления о новых концертах и шоу. Рассказываем, как это сделать и где искать уведомления.',
        keywords: [
            'подписка на комиков',
            'подписаться на комика',
            'уведомления о новых стендапах',
            'следить за любимыми комиками',
            'уведомления о новом стендапе',
            'новые выступления комиков',
            'подписка на группы комиков',
        ],
    },

    title: 'Подписка на комиков и группы, чтобы ничего не пропускать',
    content: (
        <>
            <p>
                Любимый комик выпускает новый концерт, а&nbsp;Вы&nbsp;узнаёте об&nbsp;этом через месяц
                из&nbsp;чужого разговора. Чтобы такого не&nbsp;было, на&nbsp;<strong>Камеди
                Портал</strong> можно <strong>подписаться на&nbsp;комиков и&nbsp;группы</strong>. Когда
                в&nbsp;каталоге появится их&nbsp;новое выступление, Вам придёт уведомление.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как подписаться</h2>
                <p>
                    Откройте
                    страницу <Link href="/comedians" className="link">комика</Link> или <Link href="/comedians/groups" className="link">группы</Link> и&nbsp;нажмите <strong>«Подписаться»</strong>.
                    Можно и&nbsp;не&nbsp;заходить на&nbsp;страницу. На&nbsp;карточках в&nbsp;списках комиков
                    и&nbsp;групп и&nbsp;в&nbsp;результатах поиска есть колокольчик, он&nbsp;делает то&nbsp;же
                    самое.
                </p>
                <p>
                    Закрашенный колокольчик значит, что Вы&nbsp;уже подписаны. Нажмите на&nbsp;него ещё раз,
                    и&nbsp;подписка исчезнет. Для подписок нужен аккаунт.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Где искать уведомления</h2>
                <p>
                    Они собираются под колокольчиком в&nbsp;шапке сайта. Красная точка на&nbsp;нём подскажет, что
                    есть новое. В&nbsp;уведомлении видно, что вышло и&nbsp;у&nbsp;кого, а&nbsp;понравившееся
                    выступление можно сразу отложить в&nbsp;избранное.
                </p>
                <p>
                    Мы&nbsp;добавляем в&nbsp;каталог не&nbsp;только премьеры. Иногда там появляется и&nbsp;старый
                    концерт, которого раньше не&nbsp;было, и&nbsp;о&nbsp;нём Вы&nbsp;тоже узнаете.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Все подписки в&nbsp;одном месте</h2>
                <p>
                    Список лежит во&nbsp;вкладке <strong>«Подписки»</strong> в&nbsp;Вашем профиле. Рядом
                    с&nbsp;каждым комиком и&nbsp;каждой группой видно, сколько их&nbsp;выступлений есть
                    в&nbsp;каталоге и&nbsp;какое из&nbsp;них последнее. Там&nbsp;же можно отписаться.
                </p>
            </section>

            <div className="hidden w-full overflow-hidden rounded shadow-2xl sm:block">
                <Image
                    src="/images/screenshots/desktop/subscriptions.jpg"
                    width={1280}
                    height={1231}
                    alt="Вкладка «Подписки» в профиле на Камеди Портал"
                />
            </div>

            <div className="sm:hidden">
                <Image
                    src="/images/screenshots/mobile/subscriptions.png"
                    width={800}
                    height={1576}
                    alt="Вкладка «Подписки» в профиле на Камеди Портал на телефоне"
                />
            </div>

            <p>
                Начните с&nbsp;тех, чьи концерты Вы&nbsp;уже пересматривали. Если не&nbsp;знаете, кого выбрать,
                загляните в&nbsp;<Link href="/top-special" className="link">топ спешлов</Link>, там собраны комики,
                которых высоко оценили другие зрители.
            </p>
        </>
    ),
}
