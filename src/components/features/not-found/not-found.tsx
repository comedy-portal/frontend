import { MicIcon } from 'lucide-react'

import Link from 'next/link'

import { buildTopSpecialUrl } from '@/utils/helpers/urls'

type NotFoundProps = {
    topSpecialYear: number
}

export const NotFound = ({ topSpecialYear }: NotFoundProps) => {
    return (
        <div
            className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-gray-950 px-4 py-16 text-white"
            data-not-found
        >
            <svg aria-hidden className="absolute inset-0 size-full">
                <defs>
                    <pattern id="not-found-bricks" width="96" height="48" patternUnits="userSpaceOnUse">
                        <rect width="96" height="48" className="fill-gray-900" />
                        <path d="M0 0H96M0 24H96M0 0V24M48 24V48" className="stroke-gray-950" strokeWidth="3" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#not-found-bricks)" />
            </svg>

            {/* The stage: a spotlight from above and dark edges around it */}
            <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-gray-950)_75%)]"
            />
            <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-full bg-[conic-gradient(from_160deg_at_50%_-10%,transparent,color-mix(in_srgb,var(--color-white)_12%,transparent)_20deg,transparent_40deg)]"
            />

            <div className="relative flex flex-col items-center gap-y-8 text-center">
                <div className="flex items-center text-9xl leading-none font-extrabold" aria-label="404">
                    <span aria-hidden>4</span>
                    <MicIcon aria-hidden className="text-top mx-1 size-28 -rotate-12" strokeWidth={2.5} />
                    <span aria-hidden>4</span>
                </div>

                <div className="space-y-4">
                    <p className="text-sm text-gray-500 italic">*звук сверчков*</p>
                    <h1 className="text-3xl font-semibold sm:text-4xl">Пауза затянулась</h1>
                    <p className="max-w-md text-gray-300">
                        Страницы с&nbsp;таким адресом нет. Похоже, этот номер вырезали при&nbsp;монтаже, или
                        в&nbsp;адрес закралась опечатка.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="flex h-12 items-center justify-center rounded-lg bg-white px-8 font-semibold text-gray-950 hover:bg-gray-200"
                    >
                        На&nbsp;главную
                    </Link>
                    <Link
                        href={buildTopSpecialUrl(topSpecialYear)}
                        className="flex h-12 items-center justify-center rounded-lg bg-top px-8 font-semibold text-white hover:opacity-90"
                    >
                        Топ спешлов {topSpecialYear}
                    </Link>
                </div>
            </div>
        </div>
    )
}
