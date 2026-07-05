import { prisma } from '../../../../../lib/prisma';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

function verifyAdmin(request) {
  const token = request.cookies.get('admin_token')?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
}

function generateCnic() {
  const part1 = Math.floor(10000 + Math.random() * 90000);
  const part2 = Math.floor(1000000 + Math.random() * 9000000);
  const part3 = Math.floor(1 + Math.random() * 9);
  return `${part1}-${part2}-${part3}`;
}

export async function PATCH(request, context) {
  const params = await context.params;
  const admin = verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = params;
  const { status } = await request.json();

  if (!['approved', 'rejected'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const dataToUpdate = { status };

  if (status === 'approved') {
    dataToUpdate.cnicNumber = generateCnic();
  }

  const citizen = await prisma.citizen.update({
    where: { id },
    data: dataToUpdate,
  });

  return NextResponse.json({ citizen });
}