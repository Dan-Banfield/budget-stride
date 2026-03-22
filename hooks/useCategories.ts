import { supabase } from "@/lib/supabase";
import { useState } from "react";

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function getCategories() {
    setLoading(true);
    const { data, error } = await supabase
      .from("categories")
      .select("category_name");
    if (error) throw error;
    setCategories(data.map((c) => c.category_name));
    setLoading(false);
  }

  return {
    categories,
    loading,
    getCategories,
  };
}
