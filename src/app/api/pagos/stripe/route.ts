import { NextRequest, NextResponse } from 'next/server';

// TODO: Instalar y configurar Stripe: npm install stripe
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' });

export async function POST(req: NextRequest) {
  try {
    const { amount, currency, destination, days } = await req.json();

    // TODO: Crear Payment Intent con Stripe
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: Math.round(amount * 100), // centavos
    //   currency: currency ?? 'usd',
    //   metadata: { destination, days },
    // });
    // return NextResponse.json({ clientSecret: paymentIntent.client_secret });

    console.log('[/api/pagos/stripe] Pago pendiente de implementar:', { amount, currency, destination, days });
    return NextResponse.json({ error: 'Stripe no configurado aún' }, { status: 501 });
  } catch (error) {
    console.error('[/api/pagos/stripe] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
