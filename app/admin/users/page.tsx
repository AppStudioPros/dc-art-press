import { requireManager, studioSession } from '@/lib/cms/server'
import { People } from './People'
export default async function UsersPage() {
  const member = await requireManager()
  const { data, error } = await (await studioSession()).rpc('dc_people')
  if (error) throw new Error('Unable to load studio users.')
  return <People people={data || []} role={member.role} email={member.email} />
}
