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
              src="/images/story_sketch.jpg"
              alt="YAVANĀ Courtyard"
              fill
              className="object-cover object-center transition-transform duration-[1500ms] hover:scale-105"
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
                The world demands our constant motion. It is loud, insistent, and perpetually rushing. 
                When we conceived YAVANĀ, we chose not to echo the noise outside, but to craft its antidote. 
                We sought to curate a space where time decelerates.
              </p>
              <p>
                This courtyard transcends mere hospitality; it is an architectural embrace for the 
                exhausted mind. We hold a deep psychological conviction that true luxury is not excess, 
                but the reclamation of silence. Here, a cup of coffee is a meditation, the raw stone walls 
                ground the spirit, and the act of sitting quietly becomes a profound return to oneself.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
