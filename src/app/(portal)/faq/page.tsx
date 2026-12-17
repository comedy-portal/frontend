import { JsonLd } from '@/components/features/common/seo/json-ld'
import { Faq } from '@/components/features/faq/faq'
import { buildFaqSchema } from '@/utils/helpers/schema-org'

// Plain-text versions of the answers shown on the page
const FAQ_ITEMS = [
    {
        question: 'Как устроены рейтинги на Камеди Портал?',
        answer: 'Рейтинги формируются из оценок пользователей: каждая оценка влияет на место выступления в топах. Подробнее в статье блога «Как устроены рейтинги на Камеди Портал».',
    },
    {
        question: 'Как установить Камеди Портал на смартфон или компьютер?',
        answer: 'Сайт поддерживает технологию PWA, поэтому его можно установить на главный экран смартфона, планшета или компьютера и пользоваться им как приложением. Подробная инструкция есть в блоге.',
    },
    {
        question: 'Как предложить контент для Камеди Портал?',
        answer: 'Заполните форму предложения контента, укажите ссылку на видео и добавьте краткое описание. Подробная инструкция по заполнению формы есть в блоге.',
    },
]

export default function FaqPage() {
    return (
        <>
            <JsonLd data={buildFaqSchema(FAQ_ITEMS)} />
            <Faq />
        </>
    )
}
