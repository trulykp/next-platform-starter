import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { text } = await request.json();

        if (!text) {
            return NextResponse.json({ error: 'Text is required' }, { status: 400 });
        }

        // Initialize OpenAI client with Netlify AI Gateway
        // Netlify automatically provides OPENAI_API_KEY and OPENAI_BASE_URL
        // environment variables when AI Gateway is enabled
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
            baseURL: process.env.OPENAI_BASE_URL,
        });

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant that translates modern English tasks into a formal, flowery Victorian era style. Keep the meaning but change the tone.'
                },
                {
                    role: 'user',
                    content: `Translate this task to Victorian style: "${text}"`
                }
            ],
        });

        const victorianText = completion.choices[0].message.content;

        return NextResponse.json({ text: victorianText });
    } catch (error) {
        console.error('Error calling AI:', error);
        return NextResponse.json({ error: 'Failed to transcribe' }, { status: 500 });
    }
}
