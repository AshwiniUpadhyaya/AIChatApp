import Constants from 'expo-constants';

const GEMINI_API_KEY = Constants.expoConfig?.extra?.geminiApiKey;

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function fetchGeminiReply(conversation) {
  if (!GEMINI_API_KEY) {
    throw new Error(
      'No API key found. Check your .env file and app.config.js, then restart with: npx expo start -c'
    );
  }

  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: conversation.map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.text }],
      })),
    }),
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('Your API key was rejected. Check that it is correct.');
    }
    if (response.status === 429) {
      throw new Error('Too many requests. Wait a moment and try again.');
    }
    if (response.status >= 500) {
      throw new Error('Gemini is having trouble right now. Try again shortly.');
    }
    throw new Error(`Request failed with status ${response.status}.`);
  }

  const data = await response.json();
  const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!replyText) {
    throw new Error('Gemini did not return any text. Try rephrasing your message.');
  }

  return replyText;
}
