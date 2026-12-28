import Link from 'next/link'
import { getStudioDraftList } from '@/app/blog/studio'
import { requireMember } from '@/lib/cms/server'

export const dynamic = 'force-dynamic'

export default async function StudioAdmin({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireMember()
  const [posts, { q = '' }] = await Promise.all([getStudioDraftList(), searchParams])
  const query = typeof q === 'string' ? q.trim().toLowerCase() : ''
  const filtered = posts.filter(post => post.title.toLowerCase().includes(query))
  return <>
    <div className="admin-toolbar"><h1>Studio Blog</h1><Link className="admin-button" href="/admin/blog/new">New post</Link></div>
    <form className="admin-toolbar" method="get">
      <label>Search posts<input type="search" defaultValue={query} name="q" /></label>
      <button className="admin-secondary">Search</button>
    </form>
    <div className="admin-card">
      {filtered.length ? <table>
        <thead><tr><th scope="col">Post</th><th scope="col">Visibility</th></tr></thead>
        <tbody>{filtered.map(post => <tr key={post.slug}>
          <td><Link href={`/admin/blog/${post.slug}`}>{post.title}</Link></td>
          <td>{post.live ? 'Published' : 'Draft'}</td>
        </tr>)}</tbody>
      </table> : <p>No matching posts.</p>}
    </div>
  </>
}
