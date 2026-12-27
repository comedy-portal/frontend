import Link from 'next/link'

import { ContentSubmitLink } from '@/components/features/common/content-submit-link'
import { ExternalLink } from '@/components/ui/external-link'
import { TELEGRAM_CHANNEL_URL } from '@/utils/constants'

type AboutUsProps = {
    supportEmail: string
}

export const AboutUs = ({ supportEmail }: AboutUsProps) => {
    return (
        <div className="space-y-8">
            <div className="space-y-4">
                <p>
                    На&nbsp;<strong>Камеди Портал</strong> собраны стендап и&nbsp;комедийные шоу на&nbsp;русском языке.
                    Рейтинг каждого выступления складывается из&nbsp;оценок зрителей.
                </p>
                <p>
                    Мы&nbsp;сами любим стендап и&nbsp;знаем, как трудно бывает выбрать, что посмотреть вечером. Поэтому
                    держим сольные концерты, шоу, подкасты и&nbsp;импровизации в&nbsp;одном месте и&nbsp;помогаем найти
                    то, что придётся по&nbsp;душе именно Вам.
                </p>
            </div>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как найти, что посмотреть</h2>
                <p>
                    На&nbsp;
                    <Link href="/content" className="link">
                        странице контента
                    </Link>{' '}
                    можно выбрать формат, годы и&nbsp;оценку, а&nbsp;в&nbsp;
                    <Link href="/top-special" className="link">
                        топе спешлов
                    </Link>{' '}
                    Вы&nbsp;найдёте лучшие сольные концерты этого года и&nbsp;за&nbsp;всё время. У&nbsp;
                    <Link href="/comedians" className="link">
                        комиков
                    </Link>{' '}
                    есть свои страницы со&nbsp;всеми выступлениями.
                </p>
                <p>
                    Большинство видео можно{' '}
                    <Link href="/blog/watch-online" className="link">
                        смотреть онлайн прямо на&nbsp;сайте
                    </Link>
                    , бесплатно и&nbsp;без регистрации.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Оценки и&nbsp;рецензии зрителей</h2>
                <p>
                    Юмор у&nbsp;каждого свой, поэтому нам интересно мнение зрителей. Поставьте выступлению оценку
                    от&nbsp;1 до&nbsp;10 и&nbsp;напишите рецензию, если есть что сказать. Из&nbsp;оценок складываются{' '}
                    <Link href="/blog/rating" className="link">
                        рейтинги
                    </Link>{' '}
                    и&nbsp;топы, а&nbsp;рецензии помогают решить, стоит&nbsp;ли смотреть концерт.
                </p>
                <p>
                    Всё, что Вы&nbsp;оценили и&nbsp;отложили на&nbsp;потом, хранится в&nbsp;
                    <Link href="/blog/profile" className="link">
                        профиле
                    </Link>
                    . Ещё можно{' '}
                    <Link href="/blog/subscriptions" className="link">
                        подписаться на&nbsp;любимых комиков
                    </Link>{' '}
                    и&nbsp;узнавать об&nbsp;их&nbsp;новых выступлениях.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Помогите нам собрать больше выступлений</h2>
                <p>
                    Не&nbsp;нашли любимое шоу или сами выступаете?{' '}
                    <ContentSubmitLink>Пришлите ссылку</ContentSubmitLink>, и&nbsp;после проверки мы&nbsp;добавим
                    выступление на&nbsp;сайт.
                </p>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Как с&nbsp;нами связаться</h2>
                <p>
                    Ответы на&nbsp;частые вопросы есть в&nbsp;разделе{' '}
                    <Link href="/faq" className="link">
                        «Вопросы и&nbsp;ответы»
                    </Link>
                    . Если нужного там нет, что-то не&nbsp;работает или есть идея, напишите нам на{' '}
                    <Link href={`mailto:${supportEmail}`} className="link">
                        {supportEmail}
                    </Link>{' '}
                    или в&nbsp;
                    <ExternalLink href={TELEGRAM_CHANNEL_URL} className="link">
                        Telegram
                    </ExternalLink>
                    .
                </p>
            </section>
        </div>
    )
}
