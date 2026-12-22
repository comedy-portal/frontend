import Image from 'next/image'
import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'
import { BlogArticle } from '@/utils/types/blog'

// prettier-ignore
export const contentSubmitArticle: BlogArticle = {
    slug: 'content-submit',
    date: '2026-01-13',

    preview: {
        image: '/images/articles/content-submit.jpg',
        title: 'Как предложить контент для Камеди Портал',
        description: 'Не нашёл любимое шоу или новый стендап? Предложи видео для Камеди Портал! Удобная форма для ссылок, описаний и информации о комиках.',
    },

    metadata: {
        title: 'Предложить контент для Камеди Портал и добавить любимые шоу и спешлы',
        description: 'Не нашёл любимое шоу или новый стендап? Предложи видео для Камеди Портал! Удобная форма для ссылок, описаний и информации о комиках.',
        keywords: ['добавить комика', 'добавить видео', 'добавить стендап'],
    },

    title: 'Как предложить контент для Камеди Портал',
    content: (
        <>
            <p>Мы&nbsp;ценим вклад нашей аудитории и&nbsp;комиков. Если у&nbsp;Вас есть идея для нового контента, будь&nbsp;то спешл, юмористический подкаст или шоу, Вы&nbsp;можете легко предложить его для добавления в&nbsp;сервис.</p>
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Важно</h2>
                <p>Мы&nbsp;добавляем только контент, который соответствует нашим типам и&nbsp;описанию форматов. Подробности о&nbsp;подходящем контенте можно посмотреть <Link href="/blog/content-formats" className="link">здесь</Link>.</p>
            </div>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как это работает</h2>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>нажмите <ContentSubmitLink>&laquo;Предложить контент&raquo;</ContentSubmitLink> прямо здесь или найдите такую&nbsp;же кнопку на&nbsp;сайте;</li>
                    <li>
                        на&nbsp;большом экране это кнопка с&nbsp;плюсом, она всегда видна в&nbsp;верхней части страницы;
                    </li>
                    <li>
                        на&nbsp;мобильных устройствах нажмите на&nbsp;меню в&nbsp;правом верхнем углу, там найдёте кнопку &laquo;Предложить контент&raquo;. Просто нажмите&nbsp;её, и&nbsp;поверх страницы откроется окно с&nbsp;формой;
                    </li>
                    <li>
                        на&nbsp;любом экране внизу каждой страницы есть блок &laquo;Знаете выступление, которого здесь нет?&raquo; с&nbsp;той&nbsp;же кнопкой.
                    </li>
                </ul>
            </section>
            
            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Заполните форму</h2>
                <p>В&nbsp;форме есть два основных поля.</p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li><strong>Ссылка на&nbsp;видео или комика.</strong> Укажите прямую ссылку на&nbsp;контент, который хотите предложить;</li>
                    <li><strong>описание видео для страницы контента (если описания нет на самой площадке, где оно выложено).</strong> Кратко расскажите, о&nbsp;чём видео, чтобы мы&nbsp;понимали, что это за&nbsp;материал и&nbsp;зачем его добавлять.</li>
                </ul>
            </section>
            
            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Для комиков и авторов</h2>
                <p>Если Вы&nbsp;автор контента или хотите дать больше информации, добавьте информацию об&nbsp;авторе контента и видео.</p>
                <ul className="list-disc sm:pl-12 pl-8 space-y-1">
                    <li>ссылка на&nbsp;социальные сети или личный сайт;</li>
                    <li>краткая биография (откуда комик, когда родился, интересные факты);</li>
                    <li>любые достижения или участие в&nbsp;проектах/шоу.</li>
                </ul>
                <p>Это помогает нам добавлять больше полезной информации о&nbsp;комике и&nbsp;делать каталог качественным и&nbsp;интересным для всех пользователей.</p>
            </section>

            
            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Отправьте предложение</h2>
                <p>После заполнения формы просто нажмите &laquo;Отправить&raquo;. Мы&nbsp;проверим контент&nbsp;и, если он&nbsp;подходит, добавим его на&nbsp;<strong>Камеди Портал</strong>.</p>
            </section>

            <div className="hidden w-full overflow-hidden rounded shadow-2xl sm:block">
                <Image
                    src="/images/screenshots/desktop/content-submit.jpg"
                    width={1280}
                    height={1231}
                    alt="Как предложить контент для Камеди Портал"
                />
            </div>

            <div className="sm:hidden">
                <Image
                    src="/images/screenshots/mobile/content-submit.png"
                    width={800}
                    height={1576}
                    alt="Как предложить контент для Камеди Портал"
                />
            </div>

            <p className="italic">
                <strong>Совет.</strong> Чем точнее и&nbsp;информативнее описание, тем быстрее мы&nbsp;сможем добавить материал в&nbsp;каталог. Даже короткий комментарий к&nbsp;видео помогает нам понять контент и&nbsp;его контекст.
            </p>
        </>
    ),
}
