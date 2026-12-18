import { AboutUs } from '@/components/features/about/about-us'
import { getSettings } from '@/services/settings/settings'

export default async function AboutUsPage() {
    const settings = await getSettings()

    return <AboutUs supportEmail={settings.supportEmail} />
}
