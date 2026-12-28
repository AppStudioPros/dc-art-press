import { requireMember } from '@/lib/cms/server'
import { PasswordForm } from '../LoginForms'
export default async function Account() {
  const member = await requireMember()
  return (
    <>
      <h1>Your account</h1>
      <p>{member.email}</p>
      <PasswordForm />
    </>
  )
}
