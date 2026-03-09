import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 });
    }

    // TODO: Integrar con servicio de email real (Resend, SendGrid, etc.)
    console.log('[/api/contacto] Nuevo mensaje de contacto:', { name, email, subject, message });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[/api/contacto] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
