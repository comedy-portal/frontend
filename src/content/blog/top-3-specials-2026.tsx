import Link from 'next/link'

import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const topSpecials2026Article: BlogArticle = {
    slug: 'top-3-specials-2026',
    date: '2027-01-02',

    preview: {
        title: 'Топ спешлов 2026&nbsp;года',
        description: 'Зрители Камеди Портал выбрали лучший стендап 2026&nbsp;года. Рассказываем о&nbsp;трёх концертах-победителях и&nbsp;о&nbsp;том, где их&nbsp;посмотреть.',
    },

    metadata: {
        title: 'Лучший стендап 2026 года, итоги топа спешлов',
        description: 'Зрители Камеди Портал выбрали лучший стендап 2026 года. Победили концерты Димы Гаврилова, Идрака Мирзализаде и Маши Щербаковой. Рассказываем, о чём они и где их посмотреть.',
        keywords: [
            'топ спешлов 2026',
            'лучший стендап 2026',
            'лучшие стендап концерты 2026',
            'русский стендап 2026',
            'рейтинг стендап концертов 2026',
            'итоги года стендап',
            'Дима Гаврилов Игрок',
            'Идрак Мирзализаде Концерт в клубе Lokal',
            'Маша Щербакова Да, это я',
        ],
    },

    title: 'Топ спешлов 2026&nbsp;года. Лучшие стендап-концерты по&nbsp;оценкам зрителей',
    content: (
        <>
            <p>
                2026&nbsp;год закончился, и&nbsp;теперь мы&nbsp;знаем, какие <strong>стендап-концерты</strong> стали
                лучшими по&nbsp;оценкам зрителей <strong>Камеди Портал</strong>. Победил «Игрок» Димы Гаврилова, второе
                место занял Идрак Мирзализаде, третье Маша Щербакова. Поздравляем!
            </p>
            <p>
                Все три концерта можно посмотреть бесплатно прямо у&nbsp;нас на&nbsp;сайте. Вместе они займут примерно
                два с&nbsp;половиной часа, как раз на&nbsp;один праздничный вечер.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">1&nbsp;место. «Игрок» Димы Гаврилова</h2>
                <p>
                    Лучшим спешлом года стал{' '}
                    <strong>
                        «<Link href="/content/special/474" className="link">Игрок</Link>»
                    </strong>
                    , который{' '}
                    <Link href="/comedians/dima-gavrilov" className="link">Дима Гаврилов</Link> выпустил
                    в&nbsp;феврале. Это честный и&nbsp;самоироничный час о&nbsp;том, каково быть тридцатилетним
                    в&nbsp;России. Дима шутит про спортзал, ипотеку, родителей, английский язык
                    и&nbsp;чувство, что жизнь всё время убегает вперёд.
                </p>
                <p>
                    Победа вышла непростой. Год «Игрок» закончил с&nbsp;тем&nbsp;же рейтингом, что и&nbsp;концерт
                    на&nbsp;втором месте, у&nbsp;обоих 8.4. Всё решило количество оценок.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">2&nbsp;место. «Концерт в&nbsp;клубе Lokal» Идрака Мирзализаде</h2>
                <p>
                    <Link href="/comedians/idrak-mirzalizade" className="link">Идрак Мирзализаде</Link> берёт серебро
                    второй год подряд. В&nbsp;2025-м на&nbsp;этом&nbsp;же месте был его спешл{' '}
                    «<Link href="/content/special/148" className="link">Это не&nbsp;я&nbsp;придумал</Link>».
                </p>
                <p>
                    Материал для нового{' '}
                    <strong>
                        «<Link href="/content/special/464" className="link">Концерта в&nbsp;клубе Lokal</Link>»
                    </strong>{' '}
                    Идрак писал на&nbsp;открытых микрофонах в&nbsp;Варшаве, потом доработал в&nbsp;туре «Мой второй сын»
                    по&nbsp;городам Европы и&nbsp;вернулся снимать его туда, где всё начиналось.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">3&nbsp;место. «Да, это&nbsp;я» Маши Щербаковой</h2>
                <p>
                    Для <Link href="/comedians/masha-sherbakova" className="link">Маши Щербаковой</Link> это первый
                    сольный концерт, и&nbsp;он&nbsp;сразу попал в&nbsp;тройку лучших.
                    В&nbsp;спешле{' '}
                    <strong>
                        «<Link href="/content/special/502" className="link">Да, это&nbsp;я</Link>»
                    </strong>{' '}
                    Маша вспоминает строгое воспитание и&nbsp;то, как её&nbsp;переучивали с&nbsp;левши на&nbsp;правшу,
                    говорит о&nbsp;вере, тревожности и&nbsp;дружбе с&nbsp;мужчинами. Концерт идёт 37&nbsp;минут, с&nbsp;него
                    удобно начать, если времени немного.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как мы&nbsp;определяли победителей</h2>
                <p>
                    Места распределили только <Link href="/blog/rating" className="link">оценки зрителей</Link>. Считались
                    все, что были поставлены до&nbsp;полуночи 1&nbsp;января по&nbsp;московскому времени. Если рейтинг
                    одинаковый, выше стоит концерт, у&nbsp;которого больше оценок.
                </p>
                <p>
                    Победители получили медали, и&nbsp;они останутся на&nbsp;страницах концертов навсегда. Сам рейтинг
                    при этом продолжает меняться, потому что ставить оценки можно и&nbsp;дальше. Каким топ был сразу после
                    Нового года, сохранилось{' '}
                    <Link href="/images/top-specials/2026.jpg" className="link" target="_blank">на&nbsp;скриншоте</Link>.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Что ещё посмотреть</h2>
                <p>
                    За&nbsp;пределами тройки осталось много хороших концертов, все они есть
                    в&nbsp;<Link href="/top-special/2026" className="link">топе спешлов 2026&nbsp;года</Link>.
                    А&nbsp;о&nbsp;победителях 2025-го есть{' '}
                    <Link href="/blog/top-3-specials-2025" className="link">отдельная статья</Link>.
                </p>
                <p>
                    <Link href="/top-special/2027" className="link">Топ 2027&nbsp;года</Link> уже открыт и&nbsp;ждёт первых
                    премьер. Смотрите новые концерты, ставьте оценки, и&nbsp;через год узнаем, кто станет следующим.
                    С&nbsp;Новым годом!
                </p>
            </section>
        </>
    ),
}
