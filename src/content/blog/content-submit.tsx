import Image from 'next/image'
import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const contentSubmitArticle: BlogArticle = {
    slug: 'content-submit',
    date: '2026-01-13',

    preview: {
        title: 'Как предложить контент для Камеди Портал',
        description: 'Не нашли в каталоге любимое шоу или новый стендап? Пришлите ссылку, и мы его добавим. Рассказываем, где найти форму, как её заполнить и какие выступления подходят.',
    },

    metadata: {
        title: 'Как предложить стендап, шоу или комика для Камеди Портал',
        description: 'Не нашли в каталоге любимое шоу или новый стендап? Пришлите ссылку, и мы его добавим. Рассказываем, где найти форму, как её заполнить и какие выступления подходят.',
        keywords: [
            'добавить комика',
            'добавить видео',
            'добавить стендап',
            'предложить стендап',
            'предложить шоу',
        ],
    },

    title: 'Как предложить контент для Камеди Портал',
    content: (
        <>
            <p>
                Каталог <strong>Камеди Портал</strong> пополняется в&nbsp;том числе благодаря зрителям и&nbsp;самим
                комикам. Если Вы&nbsp;знаете спешл, шоу или подкаст, которого у&nbsp;нас ещё нет, пришлите ссылку,
                и&nbsp;после проверки мы&nbsp;его добавим.
            </p>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Что мы&nbsp;добавляем</h2>
                <p>
                    Мы&nbsp;собираем комедию на&nbsp;русском языке. Лучше всего подходят полные выпуски
                    и&nbsp;концерты, а&nbsp;короткие отрывки и&nbsp;нарезки мы&nbsp;не&nbsp;берём. Какие бывают
                    форматы и&nbsp;чем они отличаются, рассказываем
                    в&nbsp;<Link href="/blog/content-formats" className="link">отдельной статье</Link>.
                </p>
                <p>
                    Перед отправкой проверьте через поиск, нет&nbsp;ли этого выступления в&nbsp;каталоге. Возможно,
                    оно уже ждёт Вашей оценки.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Где найти форму</h2>
                <p>
                    Нажмите <ContentSubmitLink>«Предложить контент»</ContentSubmitLink> прямо здесь, и&nbsp;поверх
                    страницы откроется окно с&nbsp;формой. Уходить никуда не&nbsp;нужно. Такая&nbsp;же кнопка есть
                    и&nbsp;в&nbsp;других местах.
                </p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>на&nbsp;компьютере она стоит в&nbsp;шапке рядом с&nbsp;поиском, её&nbsp;легко узнать
                    по&nbsp;плюсу;</li>
                    <li>на&nbsp;телефоне и&nbsp;планшете она спрятана в&nbsp;меню в&nbsp;правом верхнем углу;</li>
                    <li>внизу каждой страницы есть блок «Знаете выступление, которого здесь нет?».</li>
                </ul>
                <p>
                    Чтобы отправить предложение, нужно войти на&nbsp;сайт. Если Вы&nbsp;ещё не&nbsp;вошли, вместо
                    формы откроется окно входа.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как её&nbsp;заполнить</h2>
                <p>
                    Обязательное поле одно, это <strong>ссылка на&nbsp;видео или комика</strong>. Дайте прямой
                    адрес страницы, где выступление выложил сам автор или площадка.
                </p>
                <p>
                    В&nbsp;поле <strong>«Описание»</strong> расскажите, о&nbsp;чём выступление, кто в&nbsp;нём
                    участвует и&nbsp;когда оно вышло. Описание можно не&nbsp;заполнять, но&nbsp;с&nbsp;ним
                    мы&nbsp;добавим материал быстрее. В&nbsp;нём помещается до&nbsp;500&nbsp;символов.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Если Вы&nbsp;комик или автор</h2>
                <p>
                    Напишите в&nbsp;описании и&nbsp;о&nbsp;себе. Нам пригодятся
                </p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>ссылки на&nbsp;Ваши соцсети или сайт;</li>
                    <li>город, откуда Вы&nbsp;родом, и&nbsp;дата рождения;</li>
                    <li>шоу и&nbsp;проекты, в&nbsp;которых Вы&nbsp;участвовали;</li>
                    <li>пара интересных фактов.</li>
                </ul>
                <p>
                    Всё это появится на&nbsp;Вашей странице в&nbsp;каталоге. Если в&nbsp;500&nbsp;символов
                    не&nbsp;уместиться, <Link href="mailto:comedyportal.team@gmail.com" className="link">напишите
                    нам на&nbsp;почту</Link>.
                </p>
            </section>

            <div className="hidden w-full overflow-hidden rounded shadow-2xl sm:block">
                <Image
                    src="/images/screenshots/desktop/content-submit.jpg"
                    width={1280}
                    height={1231}
                    alt="Форма «Предложить контент» на Камеди Портал"
                />
            </div>

            <div className="sm:hidden">
                <Image
                    src="/images/screenshots/mobile/content-submit.png"
                    width={800}
                    height={1576}
                    alt="Форма «Предложить контент» на Камеди Портал на телефоне"
                />
            </div>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Что будет дальше</h2>
                <p>
                    Мы&nbsp;посмотрим каждое предложение. Если выступление подходит, оно появится в&nbsp;каталоге
                    со&nbsp;своей страницей, и&nbsp;другие зрители смогут его оценить.
                </p>
                <p className="bg-blue-100 p-4 rounded-lg">
                    💡 <strong>Совет.</strong> Подпишитесь на&nbsp;комика, чьё выступление Вы&nbsp;предложили. Когда
                    мы&nbsp;его добавим, Вам
                    придёт <Link href="/blog/subscriptions" className="link">уведомление</Link>.
                </p>
            </section>
        </>
    ),
}
