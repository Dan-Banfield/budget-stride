/**
 * the structure for all of these query hooks is basically the same as the last one
 * 
 * honestly don't think this hook will ever be used 
 */

import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  async function getCategories() {
    setLoading(true)
    const { data, error } = await supabase
      .from('categories')
      .select('category_name')
    if (error) throw error
    setCategories(data.map(c => c.category_name))
    setLoading(false)
  }

  return {
    categories,
    loading,
    getCategories
  }
}