'use server'
import { revalidatePath } from 'next/cache'
import { currentMember, studioSession } from '@/lib/cms/server'
import { studioOrigin } from '@/lib/cms/origin'

export async function changeAccess(_previous: string, form: FormData) {
  const member = await currentMember()
  if (!member || member.role === 'user') return 'You do not have permission to manage users.'
  const email = String(form.get('email') || '')
    .trim()
    .toLowerCase()
  const role = String(form.get('role') || 'user')
  const active = form.get('active') === 'yes'
  if (
    !['admin', 'user'].includes(role) ||
    email === member.email ||
    (role === 'admin' && member.role !== 'super_admin')
  )
    return 'This role cannot be changed here.'
  const db = await studioSession()
  const { error } = await db.rpc('dc_manage', { person: email, new_role: role, active })
  if (error) return 'Access could not be saved. Check the email and your permissions.'
  revalidatePath('/admin/users')
  return active ? 'Access saved.' : 'Access disabled.'
}

export async function inviteUser(_previous: string, form: FormData) {
  const member = await currentMember()
  if (!member || member.role === 'user') return 'You do not have permission to invite users.'
  const email = String(form.get('email') || '')
    .trim()
    .toLowerCase()
  const db = await studioSession()
  const { data, error } = await db.rpc('dc_people')
  const person = data?.find((entry: { email: string }) => entry.email === email)
  if (
    error ||
    !person?.enabled ||
    person.role === 'super_admin' ||
    (member.role === 'admin' && person.role !== 'user')
  )
    return 'Save access for this user before sending an invitation.'
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey)
    return 'Email delivery is unavailable. You can share the studio sign-in address with this user.'
  const link = (await studioOrigin()) + '/admin'
  let sent
  try {
    sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'dc-studio-invite/' + email + '/' + Math.floor(Date.now() / 300000),
      },
      body: JSON.stringify({
        from: 'Dry Creek Art Press <contact@mail.dcartpress.com>',
        to: [email],
        subject: 'Your Dry Creek Art Press studio access',
        text:
          'You have been invited to the Dry Creek Art Press studio. Open ' +
          link +
          ' and choose “Set up or recover access” to verify your email and set your password.',
      }),
      signal: AbortSignal.timeout(10000),
    })
  } catch {
    return 'The invitation could not be delivered. Access is saved and you can retry.'
  }
  return sent.ok
    ? 'Invitation sent.'
    : 'The email service could not deliver the invitation. Access is saved and you can retry.'
}
