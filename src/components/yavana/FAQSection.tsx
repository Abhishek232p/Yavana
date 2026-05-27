'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need a reservation?',
    answer:
      'We welcome walk-ins, but for sunset rooftop seating, we recommend reserving at least a day ahead. The golden hour fills quickly.',
  },
  {
    question: 'Is YAVANĀ suitable for working remotely?',
    answer:
      'Absolutely. Our Creative Nook offers power outlets, reliable Wi-Fi, and bottomless ceremonial matcha. We ask that laptop users be mindful of the sanctuary atmosphere after 6 PM.',
  },
  {
    question: 'What makes the menu special?',
    answer:
      'Every dish and drink is crafted as a ceremony — ingredients sourced from local farms and artisans, presented with reverence. Our Lotus Bloom Latte and Masala Chai Ritual are guest favorites.',
  },
  {
    question: 'Can I host a private event?',
    answer:
      'Yes. Our arched hall and rooftop terrace are available for intimate gatherings, celebrations, and creative workshops. Reach out to us for bespoke arrangements.',
  },
  {
    question: 'How do I find YAVANĀ?',
    answer:
      "From the Brahma Temple, walk towards the lake for two minutes. Turn left at the blue door with marigolds. We're the arched doorway with the carved lotus — the one that feels like silence.",
  },
  {
    question: 'What are your hours?',
    answer:
      'Café: 7:00 AM — 11:00 PM daily. Rooftop: 5:00 PM — 11:00 PM. We\'re open every day of the year.',
  },
];

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      id="faq"
      className="relative py-32 md:py-40 bg-ivory-light overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans">
            QUESTIONS
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal mt-6">
            Before You Arrive
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        >
          <Accordion type="single" collapsible className="space-y-0">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-0 border-b border-gold/20 last:border-b-0"
              >
                <AccordionTrigger className="font-serif text-lg text-charcoal hover:text-charcoal-light hover:border-l-2 hover:border-l-gold/60 pl-4 transition-all duration-500 py-6 group [&>svg]:hidden">
                  <span className="text-left pr-4">{faq.question}</span>
                  {/* Custom gold chevron */}
                  <span className="shrink-0 ml-auto flex items-center justify-center">
                    <ChevronDown className="size-5 text-gold transition-transform duration-500 group-data-[state=open]:rotate-180" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-4 border-l-2 border-l-gold/15 ml-0">
                  <p className="text-charcoal-light/70 text-sm font-sans font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
