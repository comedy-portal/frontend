import Link from 'next/link'

type SearchResultItemProps = {
    title: string
    info?: string
    href: string
    onSelect: () => void
}

export const SearchResultItem = ({ title, info, href, onSelect }: SearchResultItemProps) => {
    return (
        <Link href={href} className="block rounded-lg p-2 hover:bg-gray-100" onClick={onSelect}>
            <div className="overflow-hidden">
                <div className="text-gray-650 line-clamp-1 text-sm font-semibold wrap-break-word">{title}</div>
                {info ? <div className="line-clamp-1 text-xs wrap-break-word text-gray-400">{info}</div> : null}
            </div>
        </Link>
    )
}
