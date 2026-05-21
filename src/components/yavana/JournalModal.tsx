'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface JournalPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  image: string | null;
  published: boolean;
}

interface JournalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slug: string | null;
}

export default function JournalModal({
  open,
  onOpenChange,
  slug,
}: JournalModalProps) {
  const [article, setArticle] = useState<JournalPost | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArticle = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/journal/${slug}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError('Article not found');
        } else {
          setError('Failed to load article');
        }
        setArticle(null);
        return;
      }
      const data = await response.json();
      setArticle(data.post);
    } catch {
      setError('Unable to connect. Please try again.');
      setArticle(null);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (open && slug) {
      fetchArticle();
    }
    if (!open) {
      setArticle(null);
      setError(null);
    }
  }, [open, slug, fetchArticle]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-2xl max-h-[90vh] overflow-y-auto bg-ivory-light border-gold/15 rounded-2xl p-0"
      >
        <div className="relative">
          {/* Top decorative gold line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent z-20" />

          {/* Lotus watermark background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
            <div className="absolute -right-16 -bottom-16">
              <Image
                src="/lotus-icon.png"
                alt=""
                width={350}
                height={350}
                className="rotate-12"
              />
            </div>
          </div>

          {/* Close button - elegant gold style */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-6 right-6 z-30 w-8 h-8 flex items-center justify-center rounded-full border border-gold/20 text-gold/60 hover:text-gold hover:border-gold/40 transition-all duration-500 hover:bg-gold/5"
            aria-label="Close article"
          >
            <X size={14} strokeWidth={1.5} />
          </button>

          <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16">
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 space-y-6">
                {/* Loading skeleton */}
                <div className="w-8 h-8 relative opacity-40 animate-lotus-bloom">
                  <Image
                    src="/lotus-icon.png"
                    alt=""
                    width={32}
                    height={32}
                  />
                </div>
                <div className="w-full max-w-md space-y-4">
                  <div className="h-3 bg-gold/10 rounded-full w-24 mx-auto" />
                  <div className="h-8 bg-gold/8 rounded w-3/4 mx-auto" />
                  <div className="h-px bg-gold/15 w-32 mx-auto" />
                  <div className="space-y-3 pt-4">
                    <div className="h-3 bg-gold/6 rounded-full w-full" />
                    <div className="h-3 bg-gold/6 rounded-full w-11/12" />
                    <div className="h-3 bg-gold/6 rounded-full w-4/5" />
                    <div className="h-3 bg-gold/6 rounded-full w-full" />
                    <div className="h-3 bg-gold/6 rounded-full w-3/4" />
                  </div>
                </div>
              </div>
            )}

            {error && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <Image
                  src="/lotus-icon.png"
                  alt=""
                  width={40}
                  height={40}
                  className="opacity-20 mb-6"
                />
                <p className="text-charcoal-light/50 font-serif text-lg mb-2">
                  {error}
                </p>
                <p className="text-charcoal-light/30 font-sans text-xs tracking-wide">
                  This chapter remains unwritten
                </p>
              </motion.div>
            )}

            {article && !loading && !error && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                {/* Lotus icon at top */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.5, scale: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="mb-8"
                >
                  <Image
                    src="/lotus-icon.png"
                    alt="Lotus"
                    width={28}
                    height={28}
                  />
                </motion.div>

                {/* Date in gold uppercase */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-6"
                >
                  {article.date}
                </motion.span>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="font-serif text-3xl sm:text-4xl font-light text-charcoal text-center leading-tight mb-6 max-w-lg"
                >
                  {article.title}
                </motion.h2>

                {/* Gold divider */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '4rem' }}
                  transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                  className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-10"
                />

                {/* Content paragraphs */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="w-full max-w-xl"
                >
                  {article.content
                    .split('\n\n')
                    .filter((p) => p.trim())
                    .map((paragraph, i) => (
                      <p
                        key={i}
                        className="font-serif text-charcoal-light/80 text-[18px] leading-[1.8] mb-6 last:mb-0"
                        style={{ textIndent: i > 0 ? '1.5em' : undefined }}
                      >
                        {paragraph.trim()}
                      </p>
                    ))}
                </motion.div>

                {/* Bottom lotus watermark */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="mt-14 mb-4"
                >
                  <Image
                    src="/lotus-icon.png"
                    alt=""
                    width={20}
                    height={20}
                  />
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
