export default async function handler(req, res) {
  if (req.method!== 'POST') return res.status(405).end();

  const { question } = req.body;
  const apiKey = process.env.GROQ_API_KEY;

  if(!apiKey) {
    return res.status(500).json({ answer: "Error: GROQ_API_KEY nahi mili" });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "llama3-8b-8192", messages: [{ role: "user", content: question }] })
    });
    const data = await response.json();
    res.status(200).json({ answer: data.choices[0].message.content });
  } catch(e) {
    res.status(500).json({ answer: "Error: " + e.message });
  }
}
