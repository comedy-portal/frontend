import { NotFound } from '@/components/features/not-found/not-found'
import { getSettings } from '@/services/settings/settings'

export default async function NotFoundPage() {
    const settings = await getSettings()

    return <NotFound topSpecialYear={settings.topSpecials.featuredYear} />
}
