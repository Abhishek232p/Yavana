import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';

const reservationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  guests: z.string().min(1, 'Please select number of guests'),
  requests: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = reservationSchema.parse(body);

    const reservation = await db.reservation.create({
      data: {
        name: validated.name,
        email: validated.email,
        phone: validated.phone ?? null,
        date: validated.date,
        time: validated.time,
        guests: validated.guests,
        requests: validated.requests ?? null,
      },
    });

    return NextResponse.json(
      { message: 'Reservation confirmed', reservation },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: 'Validation failed', errors: error.errors },
        { status: 400 }
      );
    }
    console.error('Reservation error:', error);
    return NextResponse.json(
      { message: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ reservations });
  } catch (error) {
    console.error('Fetch reservations error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch reservations' },
      { status: 500 }
    );
  }
}
