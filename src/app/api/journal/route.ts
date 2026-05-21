import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

const journalSeedData = [
  {
    title: 'The Art of Doing Nothing',
    slug: 'the-art-of-doing-nothing',
    excerpt:
      'In a world addicted to productivity, we practise the radical act of being. How silence became our most luxurious offering.',
    content: `In a world addicted to productivity, we practise the radical act of being. How silence became our most luxurious offering.

There is a table by the window where the afternoon light falls like honey. It has been empty for hours — not neglected, but held. Held for whoever needs it next. This is the philosophy of YAVANĀ: that space itself is a gift.

We live in an era that measures worth by output. Every moment must be optimized, every hour accounted for. But here, in this small sanctuary in Pushkar, we offer something radical — the permission to do nothing. To sit. To breathe. To watch the light change on the stone walls and feel time slow to the pace of your own heartbeat.

The Art of Doing Nothing is not laziness. It is presence. It is the deliberate choice to be rather than to do. In a café filled with the soft sounds of pages turning and coffee being poured, doing nothing becomes a ceremony of returning to yourself.

We designed every corner of YAVANĀ for this. The curved seating that invites you to linger. The absence of clocks. The way the arched windows frame the sky like a painting that changes by the hour. This is not a café where you grab and go. This is a place where you arrive and stay.

The next time you feel the urge to fill every silence, try instead to sit in it. Let it hold you. You might be surprised by what you find in the space between breaths.`,
    date: 'December 2024',
    image: '/images/journal.png',
    published: true,
  },
  {
    title: 'Pushkar After Dark',
    slug: 'pushkar-after-dark',
    excerpt:
      "When the tourists leave and the temple bells quiet, Pushkar reveals its truest self. A guide to the night.",
    content: `When the tourists leave and the temple bells quiet, Pushkar reveals its truest self. A guide to the night.

Pushkar transforms after sunset. The daytime bustle of pilgrims and shopkeepers gives way to something older, something the town has been holding for centuries. The streets empty. The lake reflects moonlight instead of marigolds. And the silence — the silence becomes a living thing.

On our rooftop, we watch this transformation every evening. The last tourists trickle down the narrow lanes, their rickshaws fading into the distance. The temple priests complete their evening aarti, the flames casting dancing shadows on the water. And then, slowly, the real Pushkar emerges.

The night Pushkar belongs to the locals. To the sadhus who sit by the ghats in quiet meditation. To the families who emerge onto rooftops to sleep under the stars. To the ancient town itself, breathing out after a day of being witnessed by thousands.

At YAVANĀ, we keep the candles burning late. Our rooftop becomes an observatory for this nocturnal magic. The temple spires catch the last gold of sunset, then turn silver under the moon. The desert wind carries the scent of night-blooming jasmine. Somewhere, a flute plays — not for an audience, but for the sheer beauty of sound in the darkness.

This is the Pushkar we fell in love with. Not the bustling holy town of guidebooks, but the quiet, contemplative place that reveals itself only to those who stay past dark. We invite you to stay.`,
    date: 'November 2024',
    image: '/images/journal.png',
    published: true,
  },
  {
    title: 'Finding Stillness in Chaos',
    slug: 'finding-stillness-in-chaos',
    excerpt:
      "The paradox of creating calm in one of India's most spiritually intense towns. Why contrast is everything.",
    content: `The paradox of creating calm in one of India's most spiritually intense towns. Why contrast is everything.

Pushkar is not a quiet town. It was never meant to be. For thousands of years, this small Rajasthani settlement has been a crossroads of devotion — one of the oldest pilgrimage sites in India, where the sacred and the mundane exist in constant, colorful collision.

So why build a sanctuary of stillness here, of all places? Because contrast is everything.

Think of a candle in a dark room. Now think of that same candle in broad daylight. The flame is identical, but its meaning transforms entirely. In the darkness, it is a beacon. In the light, it is invisible. Stillness works the same way. In a quiet place, calm is the baseline. But in Pushkar — amid the temple bells and the chanting and the endless stream of humanity — choosing stillness becomes a profound act.

We didn't design YAVANĀ to escape Pushkar. We designed it to experience Pushkar more deeply. Step through our arched doorway, and the noise doesn't disappear — it becomes a distant melody. The chaos doesn't vanish — it becomes the context that makes the calm feel sacred.

This is the paradox we live by: that the most powerful silence exists not in the absence of sound, but in the presence of it. That stillness is not the absence of movement, but the choice to be present within it.

Every element of our space honours this philosophy. The thick stone walls that filter sound into something soft. The olive-toned interiors that calm the eye after the visual feast of the streets. The rooftop that transforms the clamor of the town below into a symphony of life.

We don't offer escape. We offer perspective. And sometimes, that changes everything.`,
    date: 'October 2024',
    image: '/images/journal.png',
    published: true,
  },
];

async function seedJournalPosts() {
  const count = await db.journalPost.count();
  if (count === 0) {
    await db.journalPost.createMany({
      data: journalSeedData,
    });
  }
}

export async function GET() {
  try {
    await seedJournalPosts();
    const posts = await db.journalPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Fetch journal posts error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch journal posts' },
      { status: 500 }
    );
  }
}
