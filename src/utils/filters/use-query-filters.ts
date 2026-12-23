import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type ParseFn<T> = (params: URLSearchParams) => T
type BuildFn<T> = (filters: T) => string

export const useQueryFilters = <T>(parseFn: ParseFn<T>, buildFn: BuildFn<T>): [T, (filters: T) => void] => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const pathname = usePathname()

    const currentFilters = parseFn(searchParams)

    const setFiltersToUrl = (filters: T) => {
        const query = buildFn(filters)
        router.push(query ? `${pathname}?${query}` : pathname)
    }

    return [currentFilters, setFiltersToUrl]
}
