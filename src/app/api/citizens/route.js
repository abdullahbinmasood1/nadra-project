import { prisma } from '../../../lib/prisma';
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, fatherName, dob, gender, address, phone } = body;

    if (!fullName || !fatherName || !dob || !gender || !address || !phone) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const trackingId = 'TRK-' + uuidv4().slice(0, 8).toUpperCase();

    const citizen = await prisma.citizen.create({
      data: {
        trackingId,
        fullName,
        fatherName,
        dob: new Date(dob),
        gender,
        address,
        phone,
      },
    });

    return NextResponse.json(
      { message: 'Application submitted', trackingId: citizen.trackingId },
      { status: 201 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}