import { NextRequest, NextResponse } from 'next/server';

// TODO: Integrar pasarela BAC Credomatic
// Requiere credenciales y documentación del banco

export async function POST(req: NextRequest) {
  try {
    const { amount, currency, destination, days } = await req.json();

    // TODO: Implementar flujo de pago BAC Credomatic
    console.log('[/api/pagos/bac] Pago pendiente de implementar:', { amount, currency, destination, days });
    return NextResponse.json({ error: 'BAC no configurado aún' }, { status: 501 });
  } catch (error) {
    console.error('[/api/pagos/bac] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
