import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

const journalSeedData = [
  {
    title: 'The Art of Doing Nothing',
    slug: 'the-art-of-doing-nothing',
    excerpt:
      'To exist without purpose is perhaps the ultimate defiance. A reflection on the psychology of stillness in an overstimulated era.',
    content: `To exist without purpose is perhaps the ultimate defiance. A reflection on the psychology of stillness in an overstimulated era.

Look at an empty chair bathed in afternoon light. The instinct of the modern mind is to fill it—to optimize the square footage, to extract value from the emptiness. At YAVANĀ, we perceive that emptiness differently. It is not a void waiting to be conquered; it is an architectural breath.

Human consciousness was not built for perpetual motion. When we demand constant friction from our neurons—endless scrolling, immediate replies, relentless optimization—we sever the tether to our own interiority. The modern tragedy is not that we have lost time, but that we have lost the capacity to inhabit it.

Stillness is often misdiagnosed as lethargy. In truth, it requires immense psychological fortitude to simply sit. To face the bare architecture of your own thoughts without the anesthetic of distraction. When you trace the rim of your coffee cup here, and listen to the muffled scrape of a chair against stone, you are participating in a quiet rebellion.

We constructed these thick walls not just to keep the heat out, but to create a physical boundary for the mind. The curvature of the archways mimics the natural droop of relaxed shoulders. The absence of clocks is an intentional cognitive release.

Stop trying to earn your rest. Sit down. Let the stone ground you. You are allowed to be merely a witness to the changing light.`,
    date: 'December 2024',
    image: '/images/journal.png',
    published: true,
  },
  {
    title: 'After Dark',
    slug: 'after-dark',
    excerpt:
      "Darkness strips away the performative nature of the day. A psychological exploration of the city's nocturnal identity.",
    content: `Darkness strips away the performative nature of the day. A psychological exploration of the city's nocturnal identity.

Daylight is inherently demanding. It illuminates the commerce, the crowds, the desperate friction of survival. But as the sun dips below the Aravallis, the psychological pressure of the city dissolves. The tourists retreat. The transactional energy evaporates. What is left is an ancient, raw vulnerability.

From our vantage point, the transition is palpable. It is not merely a change in lighting, but a shift in the town's central nervous system. The frantic cortisol of the afternoon is replaced by a heavy, communal melatonin. The lake ceases to be a spectacle and returns to being a mirror for the cosmos.

The night belongs to those who do not need to be seen. To the ascetics who understand that solitude is the only honest dialogue. To the locals who reclaim the stone steps, untethered from the gaze of strangers. The architecture itself seems to exhale, releasing the accumulated heat and noise of the thousands who walked through it.

At YAVANĀ, candlelight is not a romantic affectation; it is a neurological cue. The flicker of a flame triggers a primal calm, dialing back our hypervigilance. We watch the silver edges of the temples under the moon and realize that the most profound beauty is always indifferent to being observed.

This is the authentic self of the city. Unpackaged. Unmarketed. Quietly enduring. We invite you to witness the unmasking.`,
    date: 'November 2024',
    image: '/images/journal.png',
    published: true,
  },
  {
    title: 'Finding Stillness in Chaos',
    slug: 'finding-stillness-in-chaos',
    excerpt:
      "Without chaos, serenity has no edge. An inquiry into the necessity of contrast for human grounding.",
    content: `Without chaos, serenity has no edge. An inquiry into the necessity of contrast for human grounding.

The streets outside are a relentless sensory assault. For millennia, this geography has been a vortex of human longing, grief, commerce, and devotion. It is an overwhelming tapestry that forces the psyche to either shut down or vibrate at a manic frequency.

Why erect a temple of silence in the epicenter of the storm? Because psychologically, peace cannot be comprehended without friction.

A whisper in a silent room is ignored; a whisper in a crowded bazaar is a secret. Context dictates value. If you retreat to an isolated mountain peak, calm is simply the default state—it requires no effort. But to maintain a quiet mind amidst the suffocating press of humanity—that is a deliberate, muscular act of will. That is true grounding.

YAVANĀ was not built as an escapist fantasy. The stone walls do not block out reality; they modulate its frequency. When you pass under the archway, the chaotic roar of the street is distilled into a rhythmic hum. The chaos becomes the canvas upon which our silence is painted.

We are exploring the philosophy of the threshold. The contrast between the scorching sun outside and the cool, shadowed plaster inside shocks the nervous system into awareness. The mind, previously scattered across a thousand sensory inputs, snaps back into the physical body.

We do not offer you a place to hide. We offer you the stark contrast required to truly feel yourself exist. The noise outside is the necessary gravity that gives our inner silence its weight.`,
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
