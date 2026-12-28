'use client'
import { useActionState } from 'react'
import { changeAccess, inviteUser } from './actions'
type Person = { email: string; role: string; enabled: boolean; joined: boolean }
function Edit({ person, superAdmin }: { person?: Person; superAdmin: boolean }) {
  const [msg, action, pending] = useActionState(changeAccess, '')
  const [notice, invite, sending] = useActionState(inviteUser, '')
  return (
    <section className="admin-card">
      <h2>{person?.email || 'Add user'}</h2>
      {person && <p>{person.enabled ? (person.joined ? 'Active' : 'Awaiting first sign-in') : 'Disabled'}</p>}
      <form action={action} className="admin-toolbar">
        {person ? (
          <input type="hidden" name="email" value={person.email} />
        ) : (
          <label>
            Email
            <input type="email" name="email" autoComplete="off" required />
          </label>
        )}
        <label>
          Role
          <select name="role" defaultValue={person?.role || 'user'}>
            <option value="user">User</option>
            {superAdmin && <option value="admin">Admin</option>}
          </select>
        </label>
        <label>
          Access
          <select name="active" defaultValue={person?.enabled === false ? 'no' : 'yes'}>
            <option value="yes">Enabled</option>
            <option value="no">Disabled</option>
          </select>
        </label>
        <button disabled={pending}>{person ? 'Save access' : 'Add access'}</button>
      </form>
      <p role="status">{msg}</p>
      {person?.enabled && (
        <form action={invite}>
          <input type="hidden" name="email" value={person.email} />
          <button className="admin-secondary" disabled={sending}>
            Send invitation email
          </button>
          <span role="status"> {notice}</span>
        </form>
      )}
    </section>
  )
}
export function People({ people, role, email }: { people: Person[]; role: string; email: string }) {
  const superAdmin = role === 'super_admin'
  return (
    <>
      <h1>Studio users</h1>
      <p>
        Users can draft posts and events. Admins can publish, edit settings and manage users. Super admins can
        also manage admins.
      </p>
      <Edit superAdmin={superAdmin} />
      {people.map((p) =>
        p.email === email || p.role === 'super_admin' || (!superAdmin && p.role === 'admin') ? (
          <section key={p.email} className="admin-card">
            <h2>{p.email}</h2>
            <p>
              {p.role === 'super_admin' ? 'Super admin' : 'Admin'}
              {p.email === email ? ' · Your account' : ''}
            </p>
          </section>
        ) : (
          <Edit key={p.email + '-' + p.role + '-' + p.enabled} person={p} superAdmin={superAdmin} />
        ),
      )}
    </>
  )
}
