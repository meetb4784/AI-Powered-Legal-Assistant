const axios = require('axios');

async function askGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return {
      summary: 'AI analysis unavailable because GEMINI_API_KEY is not configured. Using offline legal summary.',
      clauses: ['No clauses available in fallback mode.'],
      risks: ['Review the document manually for obligations and liabilities.'],
      recommendations: ['Seek counsel for final legal interpretation.'],
      simplifiedExplanation: 'This is a fallback explanation generated because no Gemini API key is configured.',
      hindiExplanation: 'यह फॉलबैक स्पष्टीकरण है क्योंकि Gemini API कुंजी कॉन्फ़िगर नहीं है।',
      hinglishExplanation: 'Ye fallback explanation hai kyunki Gemini API key configure nahi hai.',
    };
  }

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      { headers: { 'Content-Type': 'application/json' } }
    );

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
    return JSON.parse(text);
  } catch (error) {
    console.error('Gemini error:', error.response?.data || error.message);
    return {
      summary: 'Fallback analysis due to AI service issue.',
      clauses: ['Please try again later.'],
      risks: ['Review manually.'],
      recommendations: ['Consult a legal professional.'],
      simplifiedExplanation: 'AI service is unavailable right now.',
      hindiExplanation: 'AI सेवा इस समय उपलब्ध नहीं है।',
      hinglishExplanation: 'AI service abhi available nahi hai.',
    };
  }
}

module.exports = { askGemini };
