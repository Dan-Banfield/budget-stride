import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useSpending() {
  const [spending, setSpending] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function getSpending() {
    setLoading(true)
    const { data, error } = await supabase
      .from('spending_instance')
      .select('*')
      .order('purchase_date', { ascending: false })
    if (error) throw error
    setSpending(data)
    setLoading(false)
  }

  async function addSpending(
    amount: number,
    categoryName: string,
    date: string,
    time: string
  ) {
    const { data: { user } } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('spending_instance')
      .insert({
        user_id: user?.id,
        purchase_amount: amount,
        category_name: categoryName,
        purchase_date: date,
        purchase_time: time
      })
    if (error) throw error
    await getSpending()
  }

  async function deleteSpending(spendingId: number) {
    const { error } = await supabase
      .from('spending_instance')
      .delete()
      .eq('spending_id', spendingId)
    if (error) throw error
    await getSpending()
  }

  return {
    spending,
    loading,
    getSpending,
    addSpending,
    deleteSpending
  }
}