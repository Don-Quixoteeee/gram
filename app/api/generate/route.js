// POST /api/generate endpoint

export async function POST(req) {
  try {
    const body = await req.json();
    const { prompt } = body;
    if (typeof prompt !== 'string' || !prompt.trim()) {
      return new Response(JSON.stringify({ error: 'Prompt is required' }), { status: 400 });
    }
    // Call OpenAI DALL·E 2 API
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return new Response(JSON.stringify({ error: 'OpenAI API key not set' }), { status: 500 });
    const openaiRes = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt,
        model: 'dall-e-2',
        n: 1,
        size: '512x512',
      }),
    });
    if (!openaiRes.ok) {
      const err = await openaiRes.json().catch(() => ({}));
      console.error('OpenAI error', err);
      return new Response(JSON.stringify({ error: 'OpenAI API error', details: err }), { status: 500 });
    }
    const data = await openaiRes.json();
    const imageUrl = data.data?.[0]?.url;
    if (!imageUrl) return new Response(JSON.stringify({ error: 'No image returned' }), { status: 500 });
    return new Response(JSON.stringify({ imageUrl, prompt }), { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
