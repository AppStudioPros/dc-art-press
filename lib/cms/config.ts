export function studioConfig() {
  const url = process.env.DC_STUDIO_SUPABASE_URL
  const key = process.env.DC_STUDIO_PUBLISHABLE_KEY
  if (!url || !key) throw new Error('Studio connection is not configured.')
  return { url, key }
}
