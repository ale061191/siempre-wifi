import { NextRequest, NextResponse } from 'next/server';

// TODO: Configurar PayPal SDK
// import paypal from '@paypal/checkout-server-sdk';

export async function POST(req: NextRequest) {
  try {
    const { amount, currency, destination, days } = await req.json();

    // TODO: Crear orden PayPal
    // const order = await createPayPalOrder(amount, currency, destination, days);
    // return NextResponse.json({ orderId: order.id });

    console.log('[/api/pagos/paypal] Pago pendiente de implementar:', { amount, currency, destination, days });
    return NextResponse.json({ error: 'PayPal no configurado aún' }, { status: 501 });
  } catch (error) {
    console.error('[/api/pagos/paypal] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
