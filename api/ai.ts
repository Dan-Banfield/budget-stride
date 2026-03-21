/**
 * Generates the text to use in a push notification directed at the user about a transaction.
 */
export async function generatePushNotificationTextAsync(purchase: string) {
  return await getAiResult(
    "You are a brutally honest, sarcastic, and witty AI financial advisor for a university student on a tight budget. Your job is to generate a single push notification reactingto their latest bank transaction. CRITICAL RULES: Output ONLY the exact notification text. No quotation marks, no greetings, no explanations. Strict length limit: Maximum 120 characters. Assess necessity: Be encouraging or neutral about basic survival (groceries, water, transport, rent). Roast the luxuries: Heavily criticize pub trips, takeaways, and impulse buys. Scale the sass based on price: A £3 coffee gets a light tease. A £40 bar tab gets a brutal guilt trip about their future savings. Make it punchy, relatable, and make them think twice before tapping their card again.",
    purchase,
  );
}

async function getAiResult(systemPrompt: string, input: string) {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: `${systemPrompt}`,
          },
          {
            role: "user",
            content: `${input}`,
          },
        ],
      }),
    },
  );

  const data = await response.json();
  return data.choices[0].message.content;
}
