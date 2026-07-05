import { prisma } from '../../../../lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const trackingId = searchParams.get('trackingId');

    if (!trackingId) {
      return NextResponse.json({ error: 'Tracking ID is required' }, { status: 400 });
    }

    const citizen = await prisma.citizen.findUnique({
      where: { trackingId },
    });

    if (!citizen) {
      return NextResponse.json({ error: 'No application found with this tracking ID' }, { status: 404 });
    }

    return NextResponse.json({ citizen });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}