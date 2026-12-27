import Image from 'next/image'
import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'

import { FaqExpander } from './components/faq-expander'

export const Faq = () => {
    return (
        <div className="space-y-4">
            <FaqExpander title="Можно ли смотреть выступления прямо на&nbsp;сайте?">
                <div className="space-y-4">
                    <p>
                        Да, большинство выступлений открывается прямо на&nbsp;Камеди Портал, бесплатно и&nbsp;без
                        регистрации. Нажмите на&nbsp;обложку на&nbsp;странице выступления, и&nbsp;видео начнётся. Если
                        посмотреть его у&nbsp;нас нельзя, мы&nbsp;дадим ссылку на&nbsp;площадку, где оно вышло.
                    </p>
                    <p>
                        Подробнее в&nbsp;статье о&nbsp;том,{' '}
                        <Link href="/blog/watch-online" className="link">
                            как смотреть стендап на&nbsp;сайте
                        </Link>
                        .
                    </p>
                </div>
            </FaqExpander>

            <FaqExpander title="Зачем регистрироваться?">
                <p>
                    Смотреть видео, читать рецензии и&nbsp;пользоваться поиском можно и&nbsp;без аккаунта.
                    Он&nbsp;нужен, чтобы ставить оценки, писать рецензии, сохранять выступления в&nbsp;избранное,
                    подписываться на&nbsp;комиков и&nbsp;предлагать контент. Пароль придумывать не&nbsp;придётся, для
                    входа мы&nbsp;пришлём код на&nbsp;почту. Что ещё есть в&nbsp;аккаунте, рассказываем в&nbsp;статье
                    про{' '}
                    <Link href="/blog/profile" className="link">
                        профиль
                    </Link>
                    .
                </p>
            </FaqExpander>

            <FaqExpander title="Как узнавать о&nbsp;новых выступлениях любимых комиков?">
                <p>
                    Подпишитесь на&nbsp;комика или группу на&nbsp;их&nbsp;странице или колокольчиком на&nbsp;карточке.
                    Когда в&nbsp;каталоге появится новое выступление, придёт уведомление на&nbsp;сайте. Подробнее
                    в&nbsp;статье про{' '}
                    <Link href="/blog/subscriptions" className="link">
                        подписки
                    </Link>
                    .
                </p>
            </FaqExpander>

            <FaqExpander title="Почему для низкой оценки нужна рецензия?">
                <p>
                    Оценку от&nbsp;1 до&nbsp;3 можно поставить только вместе с&nbsp;рецензией, чтобы другие зрители
                    и&nbsp;сам комик поняли, что именно не&nbsp;понравилось. Для оценок от&nbsp;4 до&nbsp;10 рецензия
                    не&nbsp;обязательна.
                </p>
            </FaqExpander>

            <FaqExpander title="Как устроены рейтинги на Камеди Портал?">
                <p>
                    Почему одни стендап-концерты попадают в&nbsp;топ, а&nbsp;другие нет? Всё решают оценки
                    пользователей. В&nbsp;этой{' '}
                    <Link href="/blog/rating" className="link">
                        статье
                    </Link>{' '}
                    мы&nbsp;расскажем, как формируются рейтинги на&nbsp;<strong>Камеди Портал</strong> и&nbsp;почему
                    каждая оценка действительно важна.
                </p>
            </FaqExpander>

            <FaqExpander title="Как установить Камеди Портал на&nbsp;смартфон или компьютер?">
                <div className="flex items-center space-x-4">
                    <div className="hidden w-1/3 shrink-0 sm:block">
                        <Image
                            src="/images/screenshots/mobile/content-many.png"
                            alt="Выступления на Камеди Портал на экране телефона"
                            width={800}
                            height={1576}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-4">
                        <p>
                            Наш сайт поддерживает технологию <strong>PWA (Progressive Web App)</strong>, что позволяет
                            Вам устанавливать его на&nbsp;главный экран Вашего устройства, будь&nbsp;то смартфон,
                            планшет или компьютер. Это обеспечивает быстрый доступ к&nbsp;порталу и&nbsp;удобство
                            использования, словно это&nbsp;настоящее приложение.
                        </p>
                        <p>
                            <Link href="/blog/pwa" className="link">
                                Подробная инструкция по&nbsp;установке
                            </Link>{' '}
                            на&nbsp;разные устройства и&nbsp;платформы доступна в&nbsp;нашем блоге.
                        </p>
                    </div>
                </div>
            </FaqExpander>

            <FaqExpander title="Как предложить контент для Камеди Портал?">
                <div className="space-y-4">
                    <p>
                        Вы&nbsp;можете легко предложить новый контент, будь&nbsp;то спешл, подкаст или шоу. Просто{' '}
                        <ContentSubmitLink>заполните форму</ContentSubmitLink> со&nbsp;ссылкой на&nbsp;видео или комика.
                        Описание необязательно, но&nbsp;с&nbsp;ним мы&nbsp;добавим материал быстрее.
                    </p>
                    <p>
                        <Link href="/blog/content-submit" className="link">
                            Подробная инструкция по&nbsp;заполнению формы
                        </Link>{' '}
                        доступна в&nbsp;нашем блоге.
                    </p>
                </div>
            </FaqExpander>
        </div>
    )
}
