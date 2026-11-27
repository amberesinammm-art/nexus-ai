export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "NEXUS AI is not configured yet. Add OPENAI_API_KEY in your hosting environment variables." });
  }

  const message = req.body?.message;
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Please enter a message." });
  }
  if (message.length > 12000) {
    return res.status(413).json({ error: "That message is too long. Please keep it under 12,000 characters." });
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
        tools: [{ type: "web_search" }],
        instructions: "You are NEXUS AI, a capable, clear, practical personal AI assistant. Help the user think, research, plan, and solve problems. Be honest about uncertainty and never claim to have taken an action you have not taken. Ask for approval before consequential external actions.",
        input: message,
        max_output_tokens: 1200
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("OpenAI API error:", data);
      return res.status(upstream.status === 429 ? 429 : 502).json({
        error: upstream.status === 401
          ? "The API key was rejected. Check the OPENAI_API_KEY environment variable."
          : "The AI service could not complete that request. Please try again."
      });
    }

    const reply = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n")
      .trim();

    if (!reply) {
      return res.status(502).json({ error: "The AI service returned an empty response. Please try again." });
    }
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("NEXUS AI backend error:", error);
    return res.status(500).json({ error: "NEXUS AI ran into a server error. Please try again." });
  }
}
