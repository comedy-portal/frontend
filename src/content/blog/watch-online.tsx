import Link from 'next/link'

import { ExternalLink } from '@/components/ui/external-link'
import { TELEGRAM_CHANNEL_URL } from '@/utils/constants'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const watchOnlineArticle: BlogArticle = {
    slug: 'watch-online',
    date: '2026-12-27',

    preview: {
        title: 'Смотрите стендап прямо на Камеди Портал',
        description: 'Большинство стендапов и шоу из каталога Камеди Портал теперь можно смотреть онлайн прямо на сайте, бесплатно и без регистрации. Рассказываем, как это работает.',
    },

    metadata: {
        title: 'Смотреть стендап и комедийные шоу онлайн на Камеди Портал',
        description: 'Большинство стендапов и шоу из каталога Камеди Портал теперь можно смотреть онлайн прямо на сайте, бесплатно и без регистрации. Рассказываем, как это работает.',
        keywords: [
            'ComedyPortal',
            'Камеди Портал',
            'смотреть стендап онлайн',
            'смотреть стендап бесплатно',
            'стендап онлайн',
            'стендап концерты онлайн',
            'смотреть комедийные шоу онлайн',
            'где посмотреть стендап',
            'русский стендап смотреть',
            'стендап спешлы',
        ],
    },

    title: 'Смотрите стендап прямо на Камеди Портал',
    content: (
        <>
            <p>
                Раньше <strong>Камеди Портал</strong> помогал выбрать, что посмотреть, а&nbsp;за&nbsp;самим видео
                приходилось уходить на&nbsp;другой сайт. Теперь большинство выступлений из&nbsp;каталога
                можно <strong>смотреть прямо у&nbsp;нас</strong>. Выбрали, нажали на&nbsp;обложку и&nbsp;смотрите.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как включить видео</h2>
                <p>
                    Откройте страницу любого выступления
                    из&nbsp;<Link href="/content" className="link">каталога</Link>. Если на&nbsp;обложке есть
                    круглая кнопка, нажмите на&nbsp;неё, и&nbsp;видео начнётся на&nbsp;том&nbsp;же месте. Его можно
                    развернуть на&nbsp;весь экран, а&nbsp;описание, факты и&nbsp;рецензии останутся ниже
                    на&nbsp;странице.
                </p>
                <p>
                    Регистрация для просмотра не&nbsp;нужна, и&nbsp;на&nbsp;телефоне всё работает так&nbsp;же.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Откуда берётся видео</h2>
                <p>
                    Мы&nbsp;не&nbsp;храним записи у&nbsp;себя, а&nbsp;показываем
                    плеер <strong>YouTube</strong> или <strong>VK</strong>, где выступление уже опубликовано. Если
                    у&nbsp;шоу на&nbsp;YouTube целый плейлист, он&nbsp;тоже откроется в&nbsp;плеере, и&nbsp;выпуски
                    можно смотреть один за&nbsp;другим.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Почему иногда открывается другой сайт</h2>
                <p>
                    Некоторые концерты выходят только в&nbsp;онлайн-кинотеатрах или на&nbsp;площадках, плеер
                    которых нельзя показать у&nbsp;нас. Бывает и&nbsp;так, что автор разрешил смотреть видео только
                    на&nbsp;самом YouTube. Тогда кнопка на&nbsp;обложке откроет нужную страницу в&nbsp;новой
                    вкладке. Если таких площадок несколько, сайт спросит, какая Вам удобнее.
                </p>
                <p>
                    Все ссылки всегда собраны на&nbsp;странице выступления в&nbsp;блоке <strong>«Где
                    посмотреть»</strong>. Пригодится, если Вы&nbsp;привыкли смотреть в&nbsp;приложении YouTube или
                    хотите поддержать автора лайком и&nbsp;комментарием.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Не&nbsp;знаете, что включить</h2>
                <p>
                    На&nbsp;<Link href="/" className="link">главной</Link> есть блок «Что посмотреть сегодня?».
                    Он&nbsp;предлагает случайное выступление с&nbsp;высокой оценкой, и&nbsp;видео в&nbsp;нём тоже
                    играет на&nbsp;месте. Как он&nbsp;работает, мы&nbsp;рассказали в&nbsp;статье
                    про <Link href="/blog/random-pick" className="link">случайный выбор</Link>. А&nbsp;если хочется
                    проверенного, начните с&nbsp;<Link href="/top-special" className="link">топа спешлов</Link>.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">После просмотра</h2>
                <p>
                    Поставьте оценку, пока впечатления свежие. Шкала рядом с&nbsp;видео, искать страницу заново
                    не&nbsp;придётся. По&nbsp;<Link href="/blog/rating" className="link">оценкам
                    зрителей</Link> складываются топы, а&nbsp;у&nbsp;Вас в&nbsp;профиле остаётся история того, что
                    Вы&nbsp;уже видели.
                </p>
                <p className="bg-blue-100 p-4 rounded-lg">
                    💡 <strong>Совет.</strong> Нет времени смотреть сейчас? Добавьте выступление в&nbsp;избранное
                    и&nbsp;вернитесь к&nbsp;нему вечером с&nbsp;любого устройства.
                </p>
            </section>

            <p>
                Если видео не&nbsp;открывается или ссылка
                устарела, <Link href="mailto:comedyportal.team@gmail.com" className="link">напишите
                нам</Link> на&nbsp;почту или
                в&nbsp;<ExternalLink href={TELEGRAM_CHANNEL_URL} className="link">Telegram</ExternalLink>,
                и&nbsp;мы&nbsp;всё поправим.
            </p>
        </>
    ),
}
