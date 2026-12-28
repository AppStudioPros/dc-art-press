'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { phoneHref } from '@/lib/site-settings/model'

type Contact = { email?: string; phone?: string }
const Context = createContext<Contact>({})

export function CommissionContactProvider({ email, phone, children }: Contact & { children: ReactNode }) {
  return <Context.Provider value={{ email, phone }}>{children}</Context.Provider>
}

export default function CommissionContact() {
  const { email, phone } = useContext(Context)
  return <>
    For commissions, special projects, and one-of-a-kind collaborations, {email && <>contact <a href={'mailto:' + email}>{email}</a>{phone && ' or '}</>}
    {phone && <>call <a href={phoneHref(phone)}>{phone}</a></>}
    {!email && !phone && <a href="/contact#contact-form">contact Leon</a>}.
  </>
}
