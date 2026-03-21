import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useBudget() {
  const [budgets, setBudgets] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function getBudgets() {
    setLoading(true)
    const { data, error } = await supabase
      .from('new_budget')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    setBudgets(data)
    setLoading(false)
  }

  async function addBudget(
    budgetName: string,
    budgetContext: string,
    budgetDeadline: string,
    aiDeadline: string
  ) {
    const { error } = await supabase
      .from('new_budget')
      .insert({
        budget_name: budgetName,
        budget_context: budgetContext,
        budget_deadline: budgetDeadline,
        ai_deadline: aiDeadline
      })
    if (error) throw error
    await getBudgets()
  }

  async function deleteBudget(budgetId: string) {
    const { error } = await supabase
      .from('new_budget')
      .delete()
      .eq('budget_id', budgetId)
    if (error) throw error
    await getBudgets()
  }

  return {
    budgets,
    loading,
    getBudgets,
    addBudget,
    deleteBudget
  }
}