import { connection } from 'next/server'
import { collection } from '@/lib/shopify'
import { CatalogProvider } from './ProductGrid'

export default async function StoreCatalog({ handles, children }: { handles: string[]; children: React.ReactNode }) {
  await connection()
  const entries = await Promise.all(handles.map(async handle => [handle, await collection(handle)] as const))
  return <CatalogProvider catalog={Object.fromEntries(entries)}>{children}</CatalogProvider>
}
