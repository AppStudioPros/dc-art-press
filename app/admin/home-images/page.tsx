import { getDraft } from '@/lib/cms/server'
import { defaultHomeImages, type HomeImages } from '@/lib/site-settings/model'
import HomeImagesEditor from '@/components/site-settings/HomeImagesEditor'

export default async function HomeImagesPage() {
  const record = await getDraft<HomeImages>('home-images', 'site')
  return <HomeImagesEditor published={Boolean(record?.publishedAt)} initial={record?.data ?? defaultHomeImages} version={record?.version ?? 0} />
}
