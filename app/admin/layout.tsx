import type { Metadata } from 'next'
import Link from 'next/link'
import { currentMember } from '@/lib/cms/server'
import { signOut } from './auth-actions'
import './studio.css'
export const metadata: Metadata = { title: 'Studio admin', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const member = await currentMember()
  return (
    <div className="dc-admin">
      <header className="studio-head">
        <Link href="/admin" className="studio-brand">
          Dry Creek Art Press <span>/ Studio</span>
        </Link>
        {member && (
          <form action={signOut}>
            <button className="admin-secondary">Sign out</button>
          </form>
        )}
      </header>
      {member && (
        <nav aria-label="Studio">
          <Link href="/admin/blog">Studio Blog</Link>
          <Link href="/admin/events">Events</Link>
          {member.role !== 'user' && (
            <>
              <Link href="/admin/settings">Site Settings</Link>
              <Link href="/admin/home-images">Homepage Images</Link>
              <Link href="/admin/users">Users</Link>
            </>
          )}
          <Link href="/admin/account">My account</Link>
        </nav>
      )}
      <div className="studio-content">{children}</div>
    </div>
  )
}
