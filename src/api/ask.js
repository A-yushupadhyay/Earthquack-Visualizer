export async function askLLM(prompt) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini", // or gpt-3.5-turbo
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200
    })
  });

  if (!res.ok) throw new Error("OpenAI API error");
  const data = await res.json();
  return data.choices[0].message.content;
}
