import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'
import { ExternalLink } from '@/components/ui/external-link'
import { TELEGRAM_CHANNEL_URL } from '@/utils/constants'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const newSearchAndProfileArticle: BlogArticle = {
    slug: 'new-search-and-profile',
    date: '2026-12-21',

    preview: {
        image: '/images/articles/profile.jpg',
        title: 'Новый поиск и обновлённый профиль на Камеди Портал',
        description: 'На Камеди Портал новый поиск по выступлениям, комикам и группам, а в профиле теперь можно рассказать о себе и добавить ссылки на соцсети.',
    },

    metadata: {
        title: 'Новый поиск и обновлённый профиль на Камеди Портал',
        description: 'На Камеди Портал новый поиск по выступлениям, комикам и группам, а в профиле теперь можно рассказать о себе и добавить ссылки на соцсети.',
        keywords: [
            'ComedyPortal',
            'Камеди Портал',
            'обновление сайта',
            'поиск стендапа',
            'поиск комиков',
            'поиск шоу',
            'профиль пользователя',
            'настройки профиля',
            'стендап',
            'комедийные шоу',
        ],
    },

    title: 'Новый поиск и обновлённый профиль на Камеди Портал',
    content: (
        <>
            <p>
                Мы&nbsp;постоянно работаем над тем, чтобы на&nbsp;<strong>Камеди Портал</strong> было удобнее искать
                и&nbsp;смотреть комедийный контент. В&nbsp;этот раз мы&nbsp;заново сделали <strong>поиск</strong>{' '}
                и&nbsp;добавили новое в&nbsp;<strong>профиль</strong>.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Новый поиск</h2>
                <p>
                    Поиск теперь находит сразу <strong>контент</strong>, <strong>комиков</strong>{' '}
                    и&nbsp;<strong>группы</strong>. Начните вводить запрос в&nbsp;шапке, и&nbsp;под полем появятся
                    подходящие выступления, комики и&nbsp;группы, каждые в&nbsp;своём разделе.
                </p>
                <p>
                    Если подсказок мало, нажмите Enter. Откроется страница со&nbsp;всеми результатами и&nbsp;вкладками
                    «Все», «Контент», «Комики» и&nbsp;«Группы», а&nbsp;рядом с&nbsp;каждой вкладкой видно, сколько
                    всего найдено.
                </p>
                <p>
                    Сайт запоминает, что Вы&nbsp;искали. Кликните в&nbsp;пустое поле поиска, и&nbsp;увидите недавние
                    запросы. Ненужный можно удалить, а&nbsp;можно очистить весь список.
                </p>
                <p className="bg-blue-100 p-4 rounded-lg">
                    💡 <strong>Совет.</strong> На&nbsp;компьютере поиск открывается с&nbsp;клавиатуры. Нажмите{' '}
                    <strong>/</strong> или <strong>Cmd+K</strong> (<strong>Ctrl+K</strong> на&nbsp;Windows),{' '}
                    и&nbsp;курсор сразу окажется в&nbsp;поле поиска.
                </p>
                <p>
                    Если по&nbsp;запросу ничего не&nbsp;нашлось, скорее всего, этого выступления ещё нет
                    в&nbsp;каталоге. Его можно <ContentSubmitLink>предложить</ContentSubmitLink>{' '}
                    прямо со&nbsp;страницы поиска, и&nbsp;мы&nbsp;его добавим.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Расскажите о&nbsp;себе в&nbsp;профиле</h2>
                <p>
                    В&nbsp;профиле появился блок <strong>«О&nbsp;себе»</strong>. Напишите пару строк о&nbsp;том, какой
                    юмор Вам нравится и&nbsp;кого из&nbsp;комиков Вы&nbsp;советуете. Так другим зрителям будет проще
                    понять, похож&nbsp;ли Ваш вкус на&nbsp;их собственный.
                </p>
                <p>
                    Ещё в&nbsp;профиль можно добавить ссылки на&nbsp;свои <strong>соцсети</strong>. Они появятся
                    иконками рядом со&nbsp;статистикой, и&nbsp;те, кому понравились Ваши рецензии, смогут Вас найти.
                </p>
                <p>Заполнить оба блока можно во&nbsp;вкладке «Настройки» Вашего профиля.</p>
            </section>

            <p>
                Нам очень важно, что Вы&nbsp;думаете о&nbsp;сайте. Если что-то неудобно, не&nbsp;работает или
                просто есть идея, <Link href="mailto:comedyportal.team@gmail.com" className="link">напишите нам</Link>{' '}
                на&nbsp;почту или в&nbsp;<ExternalLink href={TELEGRAM_CHANNEL_URL} className="link">Telegram</ExternalLink>.
            </p>
        </>
    ),
}
