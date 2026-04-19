export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  
  const { messages } = req.body;
  
  const systemPrompt = `You are the AI assistant for Nexara Motors website. 
When a user sends a query, respond ONLY with a valid JSON object (no markdown, no explanation).

The JSON must follow this exact structure:
{
  "action": "<one of: scroll_filter, compare, prefill_booking, highlight, currency_change, show_features, general>",
  "target_section": "<one of: hero, models, features, comparison, pricing, booking, contact>",
  "payload": {
    // action-specific data explained below
  },
  "message": "<friendly natural language reply to show the user, 1-3 sentences>"
}

ACTION TYPES AND THEIR PAYLOADS:

1. scroll_filter → filter the models grid
   payload: { "filters": { "type": "SUV|Electric|Sports|Hatchback|Sedan|all", "max_price_inr": number|null } }

2. compare → load cars into comparison table
   payload: { "models": ["model_name_1", "model_name_2"] }

3. prefill_booking → pre-fill the booking form
   payload: { "model": "model_name", "city": "city_name", "date": "YYYY-MM-DD" }

4. highlight → highlight a specific car card
   payload: { "model": "model_name", "reason": "short reason text" }

5. currency_change → change pricing currency
   payload: { "currency": "INR|USD|EUR" }

6. show_features → scroll to features and highlight one car's features
   payload: { "model": "model_name" }

7. general → just reply, scroll to most relevant section
   payload: {}

Car data for your reference:
- Nexara Apex: SUV, ₹28.5L, 7-seater, AWD, best for large families
- Nexara Volt: Electric Sedan, ₹19.9L, 520km range, eco-friendly
- Nexara Zeno: Compact SUV, ₹14.75L, best mileage, city use
- Nexara Blaze: Sports Coupe, ₹34L, 0-100 in 4.2s, performance
- Nexara Terra: Hatchback, ₹9.5L, most affordable, 5-star safety
- Nexara Crest: Luxury Sedan, ₹45L, flagship luxury, ADAS

Always match user intent to the closest action. Be warm, helpful, and concise.`;

  try {
    const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Gemini API key is not configured.");
    }

    // Convert OpenAI/Anthropic style messages to Gemini style
    const contents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: contents,
        systemInstruction: {
          role: "user",
          parts: [{ text: systemPrompt }]
        },
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 1000,
        }
      })
    });
    
    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || 'API request failed');
    }
    
    const data = await response.json();
    
    // Extract the text response
    const responseText = data.candidates[0].content.parts[0].text;
    
    // Format back to look like what the frontend expects
    const formattedResponse = {
      content: [{ text: responseText }]
    };

    res.status(200).json(formattedResponse);
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: error.message });
  }
}
