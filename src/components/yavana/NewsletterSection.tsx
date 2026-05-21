'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok && response.status !== 200) {
        toast({
          title: 'Could not subscribe',
          description: data.message || 'Please check your email and try again.',
          variant: 'destructive',
        });
        return;
      }

      setIsSuccess(true);
      setEmail('');

      toast({
        title: 'Welcome to the sanctuary',
        description: data.message || 'Your first letter is on its way.',
      });
    } catch {
      toast({
        title: 'Connection Error',
        description: 'Unable to reach our server. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-20 md:py-28 bg-ivory-light overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory-light via-ivory to-ivory-light" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Gold accent line above */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto mb-10"
        />

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h3 className="font-serif text-3xl md:text-4xl font-light text-charcoal mb-3">
                Stay in Stillness
              </h3>
              <p className="text-charcoal-light/50 text-sm font-sans font-light tracking-wide mb-10">
                Receive letters from the sanctuary
              </p>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-0 max-w-md mx-auto"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-ivory/60 border border-gold/20 border-r-0 px-5 py-3.5 text-sm font-sans font-light text-charcoal placeholder:text-charcoal-light/30 focus:outline-none focus:border-gold/40 transition-all duration-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-olive hover:bg-olive-dark text-ivory-light px-6 py-3.5 border border-olive hover:border-olive-dark transition-all duration-500 disabled:opacity-60 flex items-center gap-2 flex-shrink-0 btn-press"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border border-ivory-light/30 border-t-ivory-light rounded-full animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                </button>
              </form>

              <p className="text-charcoal-light/25 text-xs font-sans font-light mt-6 tracking-wide">
                Quiet letters, no noise. Unsubscribe anytime.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="py-6"
            >
              {/* Lotus icon */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mb-6 inline-block"
              >
                <svg width="32" height="32" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="100" cy="60" rx="18" ry="40" transform="rotate(0 100 100)" fill="#C4A96A" opacity="0.6" />
                  <ellipse cx="100" cy="60" rx="18" ry="40" transform="rotate(72 100 100)" fill="#C4A96A" opacity="0.6" />
                  <ellipse cx="100" cy="60" rx="18" ry="40" transform="rotate(144 100 100)" fill="#C4A96A" opacity="0.6" />
                  <ellipse cx="100" cy="60" rx="18" ry="40" transform="rotate(216 100 100)" fill="#C4A96A" opacity="0.6" />
                  <ellipse cx="100" cy="60" rx="18" ry="40" transform="rotate(288 100 100)" fill="#C4A96A" opacity="0.6" />
                  <circle cx="100" cy="100" r="12" fill="#6B7B5E" opacity="0.5" />
                </svg>
              </motion.div>

              <h3 className="font-serif text-2xl md:text-3xl font-light text-olive-dark mb-2">
                Welcome to the sanctuary
              </h3>
              <p className="text-charcoal-light/50 text-sm font-sans font-light">
                Your first letter is on its way.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gold accent line below */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mx-auto mt-10"
        />
      </div>
    </section>
  );
}
