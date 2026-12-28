'use server'
import { redirect } from 'next/navigation'
import { studioSession, requireMember } from '@/lib/cms/server'
import { studioOrigin } from '@/lib/cms/origin'
import { studioConfig } from '@/lib/cms/config'

export async function signIn(_previous: string, form: FormData) {
  const email = String(form.get('email') || '').trim()
  const password = String(form.get('password') || '')
  const db = await studioSession()
  const { error } = await db.auth.signInWithPassword({ email, password })
  if (error) return 'Sign-in failed. Check your email and password, or choose Set up or recover access.'
  const member = await db.rpc('dc_me')
  if (!member.data) {
    await db.auth.signOut({ scope: 'local' })
    return 'This account does not have studio access.'
  }
  redirect('/admin')
}
export async function sendAccessLink(_previous: string, form: FormData) {
  const email = String(form.get('email') || '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return 'Enter a valid email address.'
  const db = await studioSession()
  const { error } = await db.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: (await studioOrigin()) + '/admin/callback', shouldCreateUser: true },
  })
  if (error) return 'The verification email could not be sent. Please wait a moment before trying again.'
  return 'Check your email on this device. Open the verification link or paste it below.'
}
export async function verifyEmail(_previous: string, form: FormData) {
  const input = String(form.get('verification') || '').trim()
  const email = String(form.get('email') || '').trim()
  const db = await studioSession()
  let ok = false
  if (/^\d{6,10}$/.test(input)) {
    const { error } = await db.auth.verifyOtp({ email, type: 'email', token: input })
    ok = !error
  } else {
    try {
      const link = new URL(input)
      const token = link.searchParams.get('token') || link.searchParams.get('token_hash')
      if (link.origin !== new URL(studioConfig().url).origin || link.pathname !== '/auth/v1/verify' || !token)
        return 'Use the verification link from the DC Art Press sign-in email.'
      const { error } = await db.auth.verifyOtp({ type: 'email', token_hash: token })
      ok = !error
    } catch {
      return 'Paste your verification link or code.'
    }
  }
  if (!ok) return 'This link or code could not be verified. Request a fresh one.'
  const { data } = await db.rpc('dc_me')
  if (!data) {
    await db.auth.signOut({ scope: 'local' })
    return 'This account does not have studio access.'
  }
  redirect('/admin/account')
}
export async function updatePassword(_previous: string, form: FormData) {
  await requireMember()
  const password = String(form.get('password') || '')
  if (password.length < 10 || password.length > 256) return 'Choose a password with 10 to 256 characters.'
  if (password !== form.get('confirm')) return 'The two passwords do not match.'
  const db = await studioSession()
  const { error } = await db.auth.updateUser({ password })
  if (error) return 'The password could not be updated. Verify your email again and retry.'
  return 'Password saved. You can now sign in with your email and password.'
}
export async function signOut() {
  const db = await studioSession()
  await db.auth.signOut({ scope: 'local' })
  redirect('/admin/login')
}
