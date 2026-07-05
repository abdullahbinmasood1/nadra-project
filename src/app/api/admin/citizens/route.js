import { prisma } from '../../../../lib/prisma';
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

export async function GET(request) {
  const admin = verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const citizens = await prisma.citizen.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ citizens });
}