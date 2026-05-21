'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import JournalModal from './JournalModal';

const journals = [
  {
    date: 'December 2024',
    title: 'The Art of Doing Nothing',
    slug: 'the-art-of-doing-nothing',
    excerpt:
      'In a world addicted to productivity, we practice the radical act of being. How silence became our most luxurious offering.',
    readTime: '5 min read',
  },
  {
    date: 'November 2024',
    title: 'Pushkar After Dark',
    slug: 'pushkar-after-dark',
    excerpt:
      'When the tourists leave and the temple bells quiet, Pushkar reveals its truest self. A guide to the night.',
    readTime: '4 min read',
  },
  {
    date: 'October 2024',
    title: 'Finding Stillness in Chaos',
    slug: 'finding-stillness-in-chaos',
    excerpt:
      "The paradox of creating calm in one of India's most spiritually intense towns. Why contrast is everything.",
    readTime: '3 min read',
  },
];

export default function JournalSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [journalOpen, setJournalOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const openJournal = (slug: string) => {
    setSelectedSlug(slug);
    setJournalOpen(true);
  };

  return (
    <section
      ref={ref}
      id="journal"
      className="relative py-32 md:py-40 bg-ivory-light overflow-hidden"
    >
      {/* Decorative line pattern behind cards */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 39px,
            #C4A96A 39px,
            #C4A96A 40px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 39px,
            #C4A96A 39px,
            #C4A96A 40px
          )`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            The Journal
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Thoughts on Slow Living
          </h2>
        </motion.div>

        {/* Featured Image with Ken Burns effect + film grain */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          className="relative h-64 sm:h-80 md:h-96 rounded-3xl overflow-hidden mb-16 md:mb-20 film-grain"
        >
          <Image
            src="/images/journal.png"
            alt="Vintage Journal"
            fill
            className="object-cover animate-ken-burns"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
        </motion.div>

        {/* Journal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {journals.map((journal, index) => (
            <motion.article
              key={journal.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.9,
                ease: 'easeOut',
                delay: 0.3 + 0.15 * index,
              }}
              className="group cursor-pointer"
              onClick={() => openJournal(journal.slug)}
            >
              <div className="relative bg-ivory rounded-2xl p-8 sm:p-10 border border-gold/10 transition-all duration-700 group-hover:border-gold/25 group-hover:shadow-[0_8px_40px_rgba(196,169,106,0.08)] paper-texture">
                {/* Gold accent top line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gold/60 text-xs tracking-[0.3em] uppercase font-sans">
                      {journal.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-charcoal-light/40 text-xs font-sans">
                      <Clock size={10} />
                      {journal.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-light text-charcoal mb-4 leading-tight">
                    {journal.title}
                  </h3>
                  <p className="text-charcoal-light/60 text-sm font-sans font-light leading-relaxed mb-6">
                    {journal.excerpt}
                  </p>
                  <span
                    className="inline-flex items-center gap-2 text-olive text-xs tracking-[0.2em] uppercase font-sans group-hover:gap-4 transition-all duration-500"
                    onClick={(e) => {
                      e.stopPropagation();
                      openJournal(journal.slug);
                    }}
                  >
                    Read More
                    {/* Animated arrow that extends on hover */}
                    <svg
                      className="w-4 h-1 transition-all duration-500 group-hover:w-6"
                      fill="none"
                      viewBox="0 0 24 8"
                    >
                      <motion.line
                        x1="0" y1="4" x2="16" y2="4"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <motion.polyline
                        points="14,1 18,4 14,7"
                        stroke="currentColor"
                        strokeWidth="1"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Journal Reading Modal */}
      <JournalModal
        open={journalOpen}
        onOpenChange={setJournalOpen}
        slug={selectedSlug}
      />
    </section>
  );
}
