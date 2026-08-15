'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section id="story" className="relative py-24 md:py-32 bg-ivory-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full rounded-sm overflow-hidden"
          >
            <Image
              src="/images/story-doorway.png"
              alt="YAVANĀ Courtyard"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold text-xs tracking-widest uppercase font-sans mb-6 block">
              Our Space
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-8 leading-tight">
              A place to pause.
            </h2>
            
            <div className="space-y-6 text-charcoal/80 font-serif text-lg leading-relaxed">
              <p>
                Pushkar is busy. It is loud, vibrant, and constantly moving. 
                When we built YAVANĀ, we didn't want to compete with the streets outside. 
                We just wanted to offer a quiet place to sit down.
              </p>
              <p>
                We serve carefully sourced coffee, fresh food, and cold drinks. 
                The walls are thick stone, the light is soft, and the courtyard 
                is shaded. Whether you are reading a book for hours or just 
                stopping by for an espresso, you are welcome here.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
