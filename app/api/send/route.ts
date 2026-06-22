import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // In serverless architecture, the state modification happens on the frontend state tracking layer.
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Dispatcher failure" }, { status: 500 });
  }
}