import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'
import { ExternalLink } from '@/components/ui/external-link'
import { TELEGRAM_CHANNEL_URL } from '@/utils/constants'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const searchArticle: BlogArticle = {
    slug: 'search',
    date: '2026-12-21',

    preview: {
        title: 'Новый поиск на Камеди Портал',
        description: 'На Камеди Портал новый поиск. Он находит стендапы, шоу, комиков и группы, подсказывает прямо в шапке и помнит недавние запросы.',
    },

    metadata: {
        title: 'Новый поиск стендапа, шоу и комиков на Камеди Портал',
        description: 'На Камеди Портал новый поиск. Он находит стендапы, шоу, комиков и группы, подсказывает прямо в шапке и помнит недавние запросы.',
        keywords: [
            'ComedyPortal',
            'Камеди Портал',
            'поиск стендапа',
            'поиск комиков',
            'поиск шоу',
            'найти стендап',
            'найти комика',
            'найти концерт комика',
            'стендап',
            'комедийные шоу',
        ],
    },

    title: 'Новый поиск на Камеди Портал',
    content: (
        <>
            <p>
                Помните фамилию комика, но&nbsp;не&nbsp;помните, как назывался концерт? Или наоборот, в&nbsp;голове
                осталось одно слово из&nbsp;названия? Мы&nbsp;заново сделали <strong>поиск на&nbsp;Камеди
                Портал</strong>, и&nbsp;теперь найти нужное выступление можно по&nbsp;любой из&nbsp;этих зацепок.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Подсказки прямо в&nbsp;шапке</h2>
                <p>
                    Начните вводить запрос, хватит трёх букв. Под полем появятся
                    подходящие <strong>выступления</strong>, <strong>комики</strong> и&nbsp;<strong>группы</strong>,
                    каждые в&nbsp;своём разделе. У&nbsp;выступлений сразу видна оценка зрителей.
                </p>
                <p>
                    По&nbsp;имени комика находятся и&nbsp;его концерты, даже если в&nbsp;названии имени нет.
                    А&nbsp;буквы «е» и&nbsp;«ё» для поиска одинаковые, так что можно не&nbsp;следить, как
                    правильно.
                </p>
                <p>
                    На&nbsp;компьютере и&nbsp;планшете поле поиска всегда в&nbsp;шапке, а&nbsp;на&nbsp;телефоне оно
                    открывается вместе с&nbsp;меню.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Все результаты на&nbsp;одной странице</h2>
                <p>
                    Если подсказок мало, нажмите Enter или «Все результаты». Откроется страница с&nbsp;вкладками
                    «Все», «Контент», «Комики» и&nbsp;«Группы», и&nbsp;рядом с&nbsp;каждой видно, сколько всего
                    нашлось. Прямо оттуда можно отложить выступление в&nbsp;избранное
                    или <Link href="/blog/subscriptions" className="link">подписаться на&nbsp;комика</Link>.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Недавние запросы</h2>
                <p>
                    Сайт запоминает, что Вы&nbsp;искали. Нажмите на&nbsp;пустое поле, и&nbsp;увидите последние
                    запросы. Ненужный можно удалить, а&nbsp;можно очистить весь список. Запросы хранятся только
                    в&nbsp;Вашем браузере.
                </p>
                <p className="bg-blue-100 p-4 rounded-lg">
                    💡 <strong>Совет.</strong> На&nbsp;компьютере поиск открывается с&nbsp;клавиатуры.
                    Нажмите <strong>/</strong> или <strong>Cmd+K</strong> (<strong>Ctrl+K</strong> на&nbsp;Windows),
                    и&nbsp;курсор сразу окажется в&nbsp;поле поиска. По&nbsp;подсказкам можно ходить стрелками.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Если ничего не&nbsp;нашлось</h2>
                <p>
                    Проверьте, нет&nbsp;ли опечатки. Если всё верно, скорее всего, этого выступления ещё нет
                    в&nbsp;каталоге. Его можно <ContentSubmitLink>предложить</ContentSubmitLink> прямо
                    со&nbsp;страницы поиска, и&nbsp;после проверки мы&nbsp;его добавим.
                </p>
            </section>

            <p>
                Нам важно, что Вы&nbsp;думаете о&nbsp;сайте. Если что-то&nbsp;неудобно, не&nbsp;работает или просто
                есть идея, <Link href="mailto:comedyportal.team@gmail.com" className="link">напишите
                нам</Link> на&nbsp;почту или
                в&nbsp;<ExternalLink href={TELEGRAM_CHANNEL_URL} className="link">Telegram</ExternalLink>.
            </p>
        </>
    ),
}
