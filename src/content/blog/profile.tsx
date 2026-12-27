import Image from 'next/image'
import Link from 'next/link'

import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const profileArticle: BlogArticle = {
    slug: 'profile',
    date: '2026-02-04',

    preview: {
        title: 'Профиль пользователя на Камеди Портал',
        description: 'Что есть в профиле на Камеди Портал. Статистика просмотров, оценки и рецензии, избранное, подписки, рассказ о себе и ссылки на соцсети.',
    },

    metadata: {
        title: 'Профиль пользователя на Камеди Портал',
        description: 'Что есть в профиле на Камеди Портал. Статистика просмотров, оценки и рецензии, избранное, подписки, рассказ о себе и ссылки на соцсети.',
        keywords: [
            'ComedyPortal',
            'Камеди Портал',
            'профиль пользователя',
            'регистрация',
            'комедия',
            'стендап',
            'комедийные шоу',
            'избранное',
            'рекомендации',
            'статистика просмотров',
            'рейтинг стендапа',
            'персональный рейтинг стендапа',
        ],
    },

    title: 'Профиль пользователя на Камеди Портал',
    content: (
        <>
            <p>Профиль на&nbsp;<strong>Камеди Портал</strong> хранит всё, что Вы&nbsp;посмотрели, оценили и&nbsp;отложили на&nbsp;потом. По&nbsp;нему легко вспомнить любимые концерты, и&nbsp;им&nbsp;можно поделиться с&nbsp;друзьями.</p>
            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Следите за своей статистикой</h2>
                <p>Сразу после регистрации у&nbsp;Вас появляется <strong>личный профиль</strong>, где в&nbsp;удобном и&nbsp;наглядном виде отображается вся Ваша активность на&nbsp;сайте.</p>
                <p className="bg-blue-100 p-4 rounded-lg">💡 <strong>Совет. Сразу поменяйте свой никнейм.</strong> По&nbsp;умолчанию выдаётся базовый, а&nbsp;уникальное имя сделает Ваш профиль заметнее.</p>
                <p>Вот что&nbsp;Вы увидите в&nbsp;профиле.</p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>все Ваши <strong>оценки и&nbsp;рецензии</strong> на&nbsp;<strong>шоу</strong> и&nbsp;<strong>стендап-спешлы</strong>;</li>
                    <li><strong>статистику</strong>, то&nbsp;есть сколько выступлений Вы&nbsp;оценили в&nbsp;каждой категории, сколько написали рецензий и&nbsp;какие баллы ставите чаще;</li>
                    <li>фильтры по&nbsp;категории и&nbsp;году и&nbsp;сортировку, с&nbsp;ними легко найти нужную оценку;</li>
                    <li>вкладку <strong>«Подписки»</strong> с&nbsp;комиками и&nbsp;группами, за&nbsp;которыми Вы&nbsp;<Link href="/blog/subscriptions" className="link">следите</Link>.</li>
                </ul>
                <p>Во&nbsp;вкладке «Настройки» можно рассказать <strong>о&nbsp;себе</strong> и&nbsp;добавить ссылки на&nbsp;свои <strong>соцсети</strong>. Напишите пару строк о&nbsp;том, какой юмор Вам нравится и&nbsp;кого из&nbsp;комиков Вы&nbsp;советуете, и&nbsp;другим зрителям будет проще понять, похож&nbsp;ли Ваш вкус на&nbsp;их&nbsp;собственный. Подписки и&nbsp;настройки видите только Вы.</p>
                <p>Так легко вспомнить, что Вы&nbsp;уже смотрели, и&nbsp;показать другим зрителям, какой юмор Вам близок.</p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Формируйте коллекцию рекомендаций</h2>
                <p>Понравился <strong>стендап</strong> или <strong>шоу</strong> и&nbsp;хочется посоветовать его друзьям? Отправьте им&nbsp;ссылку на&nbsp;свой профиль.</p>
                <p>Вся история Ваших <strong>оценок и&nbsp;рецензий</strong> хранится в&nbsp;одном месте. Отсортируйте её&nbsp;по&nbsp;убыванию оценки, и&nbsp;наверху окажется всё самое любимое. Получится <strong>личная коллекция рекомендаций</strong>, к&nbsp;которой приятно возвращаться. Рецензию в&nbsp;ней можно изменить или удалить через меню с&nbsp;тремя точками.</p>
                <div className="hidden w-full overflow-hidden rounded shadow-2xl sm:block">
                    <Image
                        src="/images/screenshots/desktop/reviews.jpg"
                        width={1280}
                        height={1231}
                        alt="Профиль пользователя на Камеди Портал"
                    />
                </div>
    
                <div className="sm:hidden">
                    <Image
                        src="/images/screenshots/mobile/reviews.png"
                        width={800}
                        height={1576}
                        alt="Профиль пользователя на Камеди Портал"
                    />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Сохраняйте в избранное</h2>
                <p>Нашли <strong>шоу</strong> или <strong>комедийный спешл</strong>, который хотите посмотреть позже? Нажмите на&nbsp;закладку на&nbsp;карточке или на&nbsp;странице выступления, и&nbsp;оно попадёт в&nbsp;избранное.</p>
                <p>Избранные выступления</p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>сохраняются в&nbsp;Вашем профиле;</li>
                    <li>всегда доступны с&nbsp;любого устройства;</li>
                    <li>видны другим пользователям.</li>
                </ul>
                <p>Не&nbsp;можете выбрать, с&nbsp;чего начать? Нажмите <strong>«Случайный выбор»</strong> над списком, и&nbsp;сайт сам предложит что-нибудь из&nbsp;Вашего избранного. В&nbsp;чужом избранном эта кнопка тоже работает. Подробнее о&nbsp;ней в&nbsp;статье про <Link href="/blog/random-pick" className="link">случайный выбор</Link>.</p>
                <div className="hidden w-full overflow-hidden rounded shadow-2xl sm:block">
                    <Image
                        src="/images/screenshots/desktop/watchlists.jpg"
                        width={1280}
                        height={1231}
                        alt="Профиль пользователя на Камеди Портал"
                    />
                </div>
    
                <div className="sm:hidden">
                    <Image
                        src="/images/screenshots/mobile/watchlists.png"
                        width={800}
                        height={1576}
                        alt="Профиль пользователя на Камеди Портал"
                    />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Делитесь своим профилем</h2>
                <p>По&nbsp;профилю видно, что Вы&nbsp;любите, а&nbsp;что не&nbsp;понравилось. Ссылку на&nbsp;него можно отправить друзьям или поставить в&nbsp;соцсетях. На&nbsp;телефоне для этого есть кнопка в&nbsp;правом верхнем углу карточки профиля.</p>
                <div className="sm:hidden">
                    <Image
                        src="/images/screenshots/mobile/profile.png"
                        width={800}
                        height={1576}
                        alt="Профиль пользователя на Камеди Портал"
                    />
                </div>
            </section>
        </>
    ),
}
