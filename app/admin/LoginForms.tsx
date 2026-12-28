'use client'
import { useActionState, useState } from 'react'
import { signIn, sendAccessLink, verifyEmail, updatePassword } from './auth-actions'
export function LoginForms() {
  const [setup, setSetup] = useState(false)
  const [notice, login, pending] = useActionState(signIn, '')
  const [sent, emailLink, sending] = useActionState(sendAccessLink, '')
  const [verified, verify, checking] = useActionState(verifyEmail, '')
  return setup ? (
    <>
      <h1>Set up or recover access</h1>
      <p>Verify the email address your studio administrator approved.</p>
      <form action={emailLink}>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <button disabled={sending}>Send verification email</button>
        <p role="status">{sent}</p>
      </form>
      <details>
        <summary>Enter a verification link or code</summary>
        <form action={verify}>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Verification link or code
            <input name="verification" autoComplete="one-time-code" required />
          </label>
          <button disabled={checking}>Verify email</button>
          <p role="status">{verified}</p>
        </form>
      </details>
      <button className="admin-secondary" onClick={() => setSetup(false)}>
        Back to sign in
      </button>
    </>
  ) : (
    <>
      <h1>Studio sign in</h1>
      <form action={login}>
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button disabled={pending}>Sign in</button>
        <p role="status">{notice}</p>
      </form>
      <button className="admin-secondary" onClick={() => setSetup(true)}>
        Set up or recover access
      </button>
    </>
  )
}
export function PasswordForm() {
  const [message, action, pending] = useActionState(updatePassword, '')
  return (
    <form className="admin-card" action={action}>
      <label>
        New password
        <input type="password" name="password" autoComplete="new-password" minLength={10} required />
      </label>
      <label>
        Confirm password
        <input type="password" name="confirm" autoComplete="new-password" required />
      </label>
      <button disabled={pending}>Save password</button>
      <p role="status">{message}</p>
    </form>
  )
}
