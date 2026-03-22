import { supabase } from "@/lib/supabase";
import { Session, User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

export function useAuth() {
  // The object can hold either a User, or null
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get existing session on app load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      // Null conditional operator, returns null, null coalescing checks if result returned is null
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for login/logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function signUp(
    username: string,
    password: string,
    horseName?: string,
  ) {
    // Allow the use of an e-mail instead of a username for Supabase auth
    const dummyEmail = `${username}@budgetstride.com`;

    const { data, error } = await supabase.auth.signUp({
      email: dummyEmail,
      password,
    });

    if (error) {
      console.log(error);
      throw error;
    }

    await supabase.from("initialisation").insert({
      user_id: data.user?.id,
      username,
      horse_name: horseName ?? null,
    });
  }

  async function signIn(username: string, password: string) {
    const dummyEmail = `${username}@budgetstride.com`;

    const { error } = await supabase.auth.signInWithPassword({
      email: dummyEmail,
      password,
    });

    if (error) {
      console.log(error);
      throw error;
    }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  };
}
