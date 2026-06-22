import { NextResponse } from 'next/server';
import { mockDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { id, subject, body } = await req.json();

    const draftIndex = mockDb.drafts.findIndex(d => d.id === id);
    if (draftIndex === -1) {
      return NextResponse.json({ error: "Draft declaration not found" }, { status: 404 });
    }

    mockDb.drafts[draftIndex].status = 'sent';
    mockDb.drafts[draftIndex].subject = subject;
    mockDb.drafts[draftIndex].body = body;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Dispatcher failure" }, { status: 500 });
  }
}