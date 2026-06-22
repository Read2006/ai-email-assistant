import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { mockDb } from '@/lib/db';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  try {
    const { leadName, company, painPoint } = await req.json();

    const prompt = `Write a short, engaging cold sales email to ${leadName} at ${company}. 
    Highlight how our tech solutions can solve their pain point: "${painPoint}". 
    Keep it under 100 words. Do not include a subject line in the body text itself.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const aiBody = completion.choices[0].message.content || "";

    const newDraft = {
      id: Date.now().toString(),
      leadName,
      company,
      subject: `Quick question for ${company}`,
      body: aiBody,
      status: "pending" as const,
    };

    mockDb.drafts.push(newDraft);

    return NextResponse.json({ success: true, draft: newDraft });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate AI email" }, { status: 500 });
  }
}