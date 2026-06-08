import { createClient } from '@supabase/supabase-js'

// Next.js ortam değişkenlerinden URL ve Anon Key bilgilerini çekiyoruz cavo
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Eğer değişkenler .env içinde yoksa lokalde sistem kırılmasın diye mini bir check
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase URL veya Anon Key eksik! .env.local dosyanı kontrol et kanka.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)