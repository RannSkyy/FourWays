import { NextRequest, NextResponse } from 'next/server';
import { validateContactSubmission, type ContactSubmission } from '@/lib/fourways-logic';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactSubmission>;
    const payload: ContactSubmission = {
      mode: body.mode === 'contact' ? 'contact' : 'test-ride',
      fullName: typeof body.fullName === 'string' ? body.fullName : '',
      email: typeof body.email === 'string' ? body.email : '',
      hubId: typeof body.hubId === 'string' ? body.hubId : '',
      modelId: typeof body.modelId === 'string' ? body.modelId : '',
      preferredDate: typeof body.preferredDate === 'string' ? body.preferredDate : '',
      message: typeof body.message === 'string' ? body.message : '',
    };

    const validation = validateContactSubmission(payload);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, errors: validation.errors },
        { status: 400 }
      );
    }

    const referenceCode = `FW-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      referenceCode,
      mode: payload.mode,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
