/**
 * Generates the text to use in a push notification directed at the user about a transaction.
 */
export async function generatePushNotificationTextAsync() {
  // TODO: work out notification frequency.
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: "Bearer ${apiKey}",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: "",
          },
          {
            role: "user",
            content: "Spending context",
          },
        ],
      }),
    },
  );

  const data = await response.json();
  return data[0].choices[0].message.content;
}
