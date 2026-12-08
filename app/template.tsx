import type { ReactNode } from 'react'
import { ItemPreviewProvider } from '@/components/ItemPreview'

export default function Template({ children }: { children: ReactNode }) {
  return <ItemPreviewProvider>{children}</ItemPreviewProvider>
}
