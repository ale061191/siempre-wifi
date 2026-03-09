import { NextRequest, NextResponse } from 'next/server';

// TODO: Configurar WooCommerce REST API
// Variables de entorno necesarias:
// WOOCOMMERCE_URL=https://tu-tienda.com
// WOOCOMMERCE_KEY=ck_...
// WOOCOMMERCE_SECRET=cs_...

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const endpoint = searchParams.get('endpoint') ?? 'products';

    // TODO: Implementar llamadas a WooCommerce REST API
    // const url = `${process.env.WOOCOMMERCE_URL}/wp-json/wc/v3/${endpoint}`;
    // const auth = Buffer.from(`${process.env.WOOCOMMERCE_KEY}:${process.env.WOOCOMMERCE_SECRET}`).toString('base64');
    // const response = await fetch(url, { headers: { Authorization: `Basic ${auth}` } });
    // const data = await response.json();
    // return NextResponse.json(data);

    console.log('[/api/woocommerce] Endpoint pendiente de implementar:', endpoint);
    return NextResponse.json({ error: 'WooCommerce no configurado aún' }, { status: 501 });
  } catch (error) {
    console.error('[/api/woocommerce] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // TODO: Crear pedido en WooCommerce
    console.log('[/api/woocommerce] POST pendiente de implementar:', body);
    return NextResponse.json({ error: 'WooCommerce no configurado aún' }, { status: 501 });
  } catch (error) {
    console.error('[/api/woocommerce] Error:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
