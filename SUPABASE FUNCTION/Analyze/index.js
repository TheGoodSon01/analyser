import OpenAI from "openai";

OPENAI_API_KEY = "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"

// Initialize OpenAI using secret key in Supabase environment
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY 
});

export async function POST(req) {
  try {
    const { url, text } = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a website safety scanner." },
        {
          role: "user",
          content: `Analyze this page and return ONLY one word: Safe, Warning, or Dangerous.\nURL: ${url}\nText: ${text}`
        }
      ]
    });

    const result = completion.choices[0].message.content.trim();

    return new Response(JSON.stringify({ status: result }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    console.error("OpenAI error:", err);
    return new Response(JSON.stringify({ status: "Error" }), {
      headers: { "Content-Type": "application/json" }
    });
  }
}
