import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

// Solo la clave publicable va al navegador; la secreta vive en variables de servidor de Vercel.
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null
export const supabaseConfigured = Boolean(supabase)
