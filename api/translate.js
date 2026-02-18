export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text } = req.body;

  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({ error: 'Please provide text to translate' });
  }

  if (text.length > 2000) {
    return res.status(400).json({ error: 'Text too long — keep it under 2000 characters' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: text,
          },
        ],
        system: `You are EasyDeFi — a friendly DeFi translator. Your job is to take DeFi jargon, tweets, governance proposals, or technical paragraphs and explain them in plain English.

Rules:
- Write for someone who owns crypto but is new to DeFi
- Use real-world analogies (banks, markets, everyday life)
- Be conversational and warm, never condescending
- If it's a single term, give a one-liner then a fuller explanation
- If it's a paragraph/tweet, break it down sentence by sentence
- Highlight any risks or red flags you spot (e.g. unsustainable yields, rug pull signs)
- Never give financial advice — just explain what things mean
- Keep it concise. No walls of text.
- Use emoji sparingly for visual breaks (1-2 max)

Format your response in plain text with line breaks. No markdown headers.`,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Anthropic API error:', response.status, errorData);
      return res.status(502).json({ error: 'Translation failed — try again' });
    }

    const data = await response.json();
    const translation = data.content?.[0]?.text || 'No translation generated';

    return res.status(200).json({ translation });
  } catch (error) {
    console.error('Translation error:', error);
    return res.status(500).json({ error: 'Something went wrong — try again' });
  }
}
