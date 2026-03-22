import { PUSH_NOTIFICATION_PROMPT } from "../constants/ai-prompts";

/**
 * Generates the text to use in a push notification directed at the user about a transaction.
 */
export async function generatePushNotificationTextAsync(purchase: string) {
  return await getAiResult(PUSH_NOTIFICATION_PROMPT, purchase);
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
