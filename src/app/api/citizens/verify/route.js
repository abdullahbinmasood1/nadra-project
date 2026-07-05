import { prisma } from '../../../../lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const cnicNumber = searchParams.get('cnicNumber');

    if (!cnicNumber) {
      return NextResponse.json({ error: 'CNIC number is required' }, { status: 400 });
    }

    const citizen = await prisma.citizen.findUnique({
      where: { cnicNumber },
    });

    if (!citizen || citizen.status !== 'approved') {
      return NextResponse.json({ valid: false });
    }

    return NextResponse.json({
      valid: true,
      fullName: citizen.fullName,
      fatherName: citizen.fatherName,
      cnicNumber: citizen.cnicNumber,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}