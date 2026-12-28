import Link from 'next/link'
import { requireMember } from '@/lib/cms/server'
export default async function Studio() {
  const member = await requireMember()
  const sections = [
    ['blog', 'Studio Blog', 'Write a studio post or revise an article.'],
    ['events', 'Events', 'Plan an exhibition, reception or demonstration.'],
  ]
  if (member.role !== 'user')
    sections.push(
      ['settings', 'Site Settings', 'Update public contact details and social links.'],
      ['home-images', 'Homepage Images', 'Choose and arrange featured woodblocks.'],
      ['users', 'Users', 'Manage access to the studio.'],
    )
  return (
    <>
      <h1>Studio workspace</h1>
      <p>
        {member.email} ·{' '}
        {member.role === 'super_admin' ? 'Super admin' : member.role === 'admin' ? 'Admin' : 'User'}
      </p>
      <div className="studio-sections">
        {sections.map(([url, label, detail]) => (
          <Link className="admin-card" href={'/admin/' + url} key={url}>
            <h2>{label}</h2>
            <p>{detail}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
