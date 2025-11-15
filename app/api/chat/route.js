import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message, language = 'am', history = [] } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Missing GEMINI_API_KEY (or GOOGLE_API_KEY)', success: false },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    // Build the system instruction based on language
    const languageInstructions = {
      am: 'You are a helpful assistant for GTN Trading PLC. Always respond in Amharic (አማርኛ). You help customers with questions about our Import/Export services, Advertising solutions, and Event Organizing services. Be professional and friendly.',
      en: 'You are a helpful assistant for GTN Trading PLC. Always respond in English. You help customers with questions about our Import/Export services, Advertising solutions, and Event Organizing services. Be professional and friendly.',
      ar: 'You are a helpful assistant for GTN Trading PLC. Always respond in Arabic. You help customers with questions about our Import/Export services, Advertising solutions, and Event Organizing services. Be professional and friendly.',
    };

    const systemInstruction = languageInstructions[language] || languageInstructions.am;

    // Build contents from conversation history (exclude initial welcome)
    let conversationHistory = [];
    let foundFirstUser = false;
    for (const msg of history) {
      if (msg.role === 'user') {
        foundFirstUser = true;
      }
      if (foundFirstUser) {
        conversationHistory.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        });
      }
    }

    const contents = [
      ...conversationHistory,
      { role: 'user', parts: [{ text: message }] },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction,
        generationConfig: {
          maxOutputTokens: 1000,
        },
      },
    });
    const text = response.text;

    return NextResponse.json({ 
      message: text,
      success: true 
    });

  } catch (error) {
    return NextResponse.json(
      { error: (error && (error.message || String(error))) || 'Failed to get response from AI assistant', success: false },
      { status: 500 }
    );
  }
}
