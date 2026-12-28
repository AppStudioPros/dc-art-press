import { redirect } from 'next/navigation'
import { currentMember } from '@/lib/cms/server'
import { LoginForms } from '../LoginForms'
export default async function Login({ searchParams }: { searchParams: Promise<{ verification?: string }> }) {
  if (await currentMember()) redirect('/admin')
  const { verification } = await searchParams
  return (
    <div className="studio-login">
      <div className="admin-card">
        {verification && (
          <p role="alert">
            {verification === 'denied'
              ? 'This email has no studio access.'
              : 'The email link has expired or was opened on another device. Request a new link.'}
          </p>
        )}
        <LoginForms />
      </div>
    </div>
  )
}
