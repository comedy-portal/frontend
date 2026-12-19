import { ChevronRightIcon } from 'lucide-react'

import Link from 'next/link'

import { Medal } from '@/components/ui/medal'

const TOP_SPECIAL_CONFIG: Record<string, { place: 1 | 2 | 3; text: string }> = {
    '2025-top-special-1': {
        place: 1,
        text: 'Первое место в рейтинге спешлов 2025 года!',
    },
    '2025-top-special-2': {
        place: 2,
        text: 'Второе место в рейтинге спешлов 2025 года!',
    },
    '2025-top-special-3': {
        place: 3,
        text: 'Третье место в рейтинге спешлов 2025 года!',
    },
}

type AwardsTopSpecialProps = {
    name: string
}

export const AwardsTopSpecial = ({ name }: AwardsTopSpecialProps) => {
    const config = TOP_SPECIAL_CONFIG[name]

    if (!config) {
        return null
    }

    return (
        <Link
            href="/blog/top-3-specials-2025"
            target="_blank"
            className="group flex items-center gap-x-4 overflow-hidden rounded-2xl bg-[linear-gradient(90deg,var(--color-top)_15%,color-mix(in_srgb,var(--color-top)_35%,transparent)),url('/images/top-entry-point-bg.png')] bg-top-left py-4 pr-4 pl-5 text-white ring-1 ring-white/20 ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-top)"
        >
            <div className="shrink-0">
                <Medal place={config.place} />
            </div>

            <p className="flex-1 text-base leading-snug font-semibold text-balance [text-shadow:0_1px_2px_rgb(0_0_0/0.15)]">
                {config.text}
            </p>

            <ChevronRightIcon
                size={20}
                aria-hidden
                className="shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
            />
        </Link>
    )
}
