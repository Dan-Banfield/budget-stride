import { supabase } from "@/lib/supabase";
import { useState } from "react";

export type HorsePersonality = {
  horse_personality: string;
};

export type HorseProfile = {
  context_id: string;
  user_id: string;
  horse_personality: string;
  ai_context: string;
  created_at: string;
};

export function useHorseProfile() {
  const [personalities, setPersonalities] = useState<HorsePersonality[]>([]);
  const [horseProfile, setHorseProfile] = useState<HorseProfile | null>(null);
  const [loading, setLoading] = useState(false);

  async function getPersonalities() {
    setLoading(true);
    const { data, error } = await supabase
      .from("horse_personalities")
      .select("horse_personality");
    if (error) throw error;
    setPersonalities(data);
    setLoading(false);
  }

  async function getHorseProfile() {
    setLoading(true);
    const { data, error } = await supabase
      .from("user_context")
      .select("*")
      .single();
    if (error && error.code !== "PGRST116") throw error;
    setHorseProfile(data);
    setLoading(false);
  }

  async function setHorseProfileData(personality: string, context: string) {
    if (context.length > 1000)
      throw new Error("Context must be 1000 characters or less");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // upsert so it updates if exists, inserts if not
    const { error } = await supabase.from("user_context").upsert({
      user_id: user?.id,
      horse_personality: personality,
      ai_context: context,
    });
    if (error) throw error;
    await getHorseProfile();
  }

  return {
    personalities,
    horseProfile,
    loading,
    getPersonalities,
    getHorseProfile,
    setHorseProfileData,
  };
}
