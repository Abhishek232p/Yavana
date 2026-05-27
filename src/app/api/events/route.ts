import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';

const eventInquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  eventType: z.enum([
    'Intimate Celebration',
    'Corporate Retreat',
    'Creative Workshop',
    'Wedding Event',
    'Other',
  ]),
  guests: z.number().int().min(1, 'At least 1 guest required').max(30, 'Maximum 30 guests'),
  date: z.string().optional(),
  message: z.string().max(500, 'Message must be under 500 characters').optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = eventInquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: result.error.errors.map((e) => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }

    const { name, email, phone, eventType, guests, date, message } = result.data;

    // Insert using raw SQL to avoid Prisma HMR caching issues
    await db.$executeRaw`
      INSERT INTO EventInquiry (id, name, email, phone, eventType, guests, date, message, createdAt)
      VALUES (
        ${crypto.randomUUID()},
        ${name},
        ${email},
        ${phone ?? null},
        ${eventType},
        ${guests},
        ${date ?? null},
        ${message ?? null},
        datetime('now')
      )
    `;

    return NextResponse.json(
      { message: 'Inquiry received' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Event inquiry error:', error);
    return NextResponse.json(
      { message: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
