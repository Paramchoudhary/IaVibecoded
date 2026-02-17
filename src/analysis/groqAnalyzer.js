const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

function getApiKey() {
  return import.meta.env.VITE_GROQ_API_KEY || '';
}

export function isGroqConfigured() {
  return getApiKey().length > 0;
}

export async function runGroqAnalysis(code, localResult) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return null;
  }

  const codeSnippet = code.slice(0, 6000);

  const systemPrompt = `You are a code forensics expert. You analyze source code to determine if it was AI-generated or human-written. Always respond in valid JSON only, no markdown, no backticks.`;

  const userPrompt = `Analyze this code snippet and determine if it was likely AI-generated (vibe coded) or human-written. Consider patterns like: perfect formatting, excessive comments explaining obvious things, Tailwind/shadcn usage patterns, generic variable naming, over-engineered accessibility, suspiciously clean structure, lack of messy real-world workarounds, consistent naming conventions, etc.

Our local pattern scanner found: AI score ${localResult.normalizedScore}%, ${localResult.aiSignalCount} AI signals, ${localResult.humanSignalCount} human signals.

Respond ONLY with valid JSON (no markdown, no backticks, no explanation outside JSON):
{
  "verdict": "ai" or "human" or "mixed",
  "confidence": 0-100,
  "reasoning": "2-3 sentence explanation of why you think this",
  "tellTaleSigns": ["sign1", "sign2", "sign3"],
  "vibeLevel": "maximum vibe coded" or "strong vibe energy" or "some vibe traces" or "barely vibing" or "certified organic human code"
}

Code to analyze:
${codeSnippet}`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 1024,
      }),
    });

    if (response.status === 429) {
      return {
        error: true,
        errorType: 'rate_limit',
        message: 'Rate limited — try again in a moment',
      };
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        error: true,
        errorType: 'api_error',
        message: errorData?.error?.message || `API error: ${response.status}`,
      };
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return {
        error: true,
        errorType: 'empty_response',
        message: 'Empty response from AI',
      };
    }

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      const cleaned = content
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .trim();
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        return {
          error: true,
          errorType: 'parse_error',
          message: 'Could not parse AI response',
        };
      }
    }

    return {
      error: false,
      verdict: parsed.verdict || 'mixed',
      confidence: parsed.confidence || 50,
      reasoning: parsed.reasoning || 'Analysis complete.',
      tellTaleSigns: parsed.tellTaleSigns || [],
      vibeLevel: parsed.vibeLevel || 'some vibe traces',
    };
  } catch (err) {
    return {
      error: true,
      errorType: 'network_error',
      message: err.message || 'Network error — check your connection',
    };
  }
}
