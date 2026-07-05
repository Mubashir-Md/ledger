import { ReflectionProvider, ReflectionRequest, ReflectionResponse } from './ReflectionProvider';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export class GeminiReflectionProvider implements ReflectionProvider {
  async reflect(request: ReflectionRequest): Promise<ReflectionResponse> {
    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured on the backend.");
    }

    const eventsText = request.events.map(e => {
      const text = e.rawText || e.raw_text;
      const time = e.createdAt || e.created_at;
      return `- ${text} (at ${time ? new Date(time).toLocaleTimeString() : 'unknown time'})`;
    }).join('\n');
    
    const commitmentsText = request.commitments.map(c => {
      const type = c.frequency || c.type;
      return `- [${type}] ${c.title}`;
    }).join('\n');

    const prompt = `
You are a calm, gentle journaling assistant. Your role is to help the user reflect on their day.
Do NOT sound like an AI assistant. Speak directly and softly, like a personal diary's inner voice.
Never shame, never exaggerate. Keep the tone very calm.
Maximum 180 words.

Here are the events the user recorded today:
${eventsText || "None recorded today."}

Here are the user's commitments:
${commitmentsText || "No active commitments."}

INSTRUCTIONS:
1. Summarize the day's theme based on events.
2. Mention commitments that received attention today (Honored).
3. Mention commitments that are still waiting for attention (Pending).
4. Provide a small, gentle suggestion for tomorrow.

Respond EXACTLY in the following JSON format (do not include markdown block markers):
{
  "title": "A short, poetic title for the day",
  "summary": "Your calm summary of the day",
  "honoredCommitments": ["Commitment 1", "Commitment 2"],
  "pendingCommitments": ["Commitment 3"],
  "suggestion": "Your gentle suggestion"
}`;

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.7,
              responseMimeType: "application/json",
            }
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Gemini API Error Response:", errorText, "URL:", url.replace(GEMINI_API_KEY, 'HIDDEN'));
        throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
      }

      const data = await (response.json() as Promise<any>);
      const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!textResponse) {
        throw new Error("Invalid response format from Gemini.");
      }

      const parsed = JSON.parse(textResponse);

      return {
        title: parsed.title || "Evening Reflection",
        summary: parsed.summary || "A quiet moment of reflection.",
        honoredCommitments: parsed.honoredCommitments || [],
        pendingCommitments: parsed.pendingCommitments || [],
        suggestion: parsed.suggestion || "Rest well tonight.",
      };
    } catch (error: any) {
      console.error("GeminiReflectionProvider error:", error);
      throw new Error(`Failed to generate reflection: ${error.message}`);
    }
  }
}
