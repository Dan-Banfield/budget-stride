import { supabase } from "@/lib/supabase";

export async function fetchUserContext(): Promise<string | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("user_context")
    .select("ai_context")
    .eq("user_id", user.id)
    .single();

  if (error) return null;

  return data?.ai_context ?? null;
}
