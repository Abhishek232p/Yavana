import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = newsletterSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.error.errors[0]?.message || 'Invalid email address' },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // Check for duplicates using raw query to avoid stale client cache
    const existing = await db.$queryRaw<Array<{id: string}>>`
      SELECT id FROM Newsletter WHERE email = ${email}
    `;

    if (existing.length > 0) {
      return NextResponse.json(
        { message: 'This email is already subscribed to our sanctuary letters.' },
        { status: 200 }
      );
    }

    // Create newsletter subscription using raw query
    await db.$executeRaw`
      INSERT INTO Newsletter (id, email, subscribedAt) VALUES (${crypto.randomUUID()}, ${email}, datetime('now'))
    `;

    return NextResponse.json(
      { message: 'Welcome to the sanctuary. Your first letter is on its way.' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { message: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
