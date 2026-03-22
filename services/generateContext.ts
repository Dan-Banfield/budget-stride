import { supabase } from "../lib/supabase";
import { OnboardingAnswers } from "./onboarding.types";

export async function generateAndStoreContext(
  answers: OnboardingAnswers,
): Promise<string> {
  // TODO: refactor into constants. Requires handling of 'answers'
  const prompt = `
    You are generating a concise personal finance context paragraph (under 1000 characters) for an AI financial assistant.
    This paragraph will be used to personalise financial notifications and advice for this user.
    
    Here is what we know about the user:
    - Name: ${answers.userName}
    - Age: ${answers.age}
    - Employment: ${answers.employmentStatus}
    ${answers.employmentStatus === "other" ? `- Employment details: ${answers.otherSelected}` : ""}
    ${answers.incomeSource ? `- Employer/Income source: ${answers.incomeSource}` : ""}
    ${answers.supportIncome ? `- Additional income: ${answers.supportIncomeVolume}` : ""}
    - Housing: ${answers.housingInfo}
    - Has monthly repayments: ${answers.debtRepayments}
    ${answers.smokingStatus ? `- Spends on smoking/vaping: yes, wants to reduce: ${answers.wantsToReduceSmoking}` : ""}
    ${answers.drinkingStatus ? `- Spends on alcohol: yes, wants to reduce: ${answers.wantsToReduceDrinking}` : ""}
    ${answers.nightsOutStatus ? `- Nights out affect budget: yes, wants to reduce: ${answers.wantsToReduceNightsOut}` : ""}
    ${answers.overspendAreas ? `- Self identified overspend areas: ${answers.overspendAreas}` : ""}
    - Financial safety net: ${answers.safetyNet}
    - Primary goal: ${answers.primaryGoal}
    - Willingness to change: ${answers.willingnessToChange}
    - Preferred accountability style: ${answers.accountabilityStyle}
    
    Generate a single paragraph summarising this user's financial situation and personality.
    This will be used as context for an AI agent called ${answers.agentName} to personalise notifications.
    Be concise, factual and under 1000 characters. Do not address the user directly.
  `;

  // Call Groq API
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 300,
        messages: [{ role: "user", content: prompt }],
      }),
    },
  );

  const data = await response.json();
  const context = data.choices[0].message.content;

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("No user logged in");

  // Map accountability style to db personality values
  const personalityMap: Record<string, string> = {
    gentle: "Gently",
    honest: "Honestly",
    brutal: "Brutally Honestly",
    rude: "Rudely",
  };

  // Store context and personality in user_context table
  const { error } = await supabase.from("user_context").upsert({
    user_id: user.id,
    horse_personality: personalityMap[answers.accountabilityStyle ?? "gentle"],
    ai_context: context,
  });

  if (error) throw error;

  // Store horse name in initialisation table
  const { error: profileError } = await supabase
    .from("initialisation")
    .update({ horse_name: answers.agentName })
    .eq("user_id", user.id);

  if (profileError) throw profileError;

  return context;
}
