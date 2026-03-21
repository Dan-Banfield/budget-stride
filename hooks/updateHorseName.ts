import { supabase } from '../lib/supabase'

/**
 * updates the horse name
 * @returns the new horse name
 */
export function useProfile() {

  async function updateHorseName(userId: string, newHorseName: string) {
    const { error } = await supabase
      .from('initialisation')
      .update({ horse_name: newHorseName })
      .eq('user_id', userId)
    if (error) throw error
  }

  return {
    updateHorseName
  }
}