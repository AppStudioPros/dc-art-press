import { getDraft } from '@/lib/cms/server'
import { defaultSettings, type SiteSettings } from '@/lib/site-settings/model'
import SettingsEditor from '@/components/site-settings/SettingsEditor'

export default async function SettingsPage() {
  const record = await getDraft<SiteSettings>('settings', 'site')
  return <SettingsEditor published={Boolean(record?.publishedAt)} initial={record?.data ?? defaultSettings} version={record?.version ?? 0} />
}
