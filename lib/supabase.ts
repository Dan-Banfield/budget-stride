import { createClient } from '@supabase/supabase-js'
import { Platform } from 'react-native'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!

const getStorage = () => {
  if (Platform.OS === 'web') {
    return undefined
  }
  const { default: AsyncStorage } = require('@react-native-async-storage/async-storage')
  return AsyncStorage
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: getStorage(),
    autoRefreshToken: true,
    persistSession: true,  // always true now, not just mobile
    detectSessionInUrl: Platform.OS === 'web',
  }
})