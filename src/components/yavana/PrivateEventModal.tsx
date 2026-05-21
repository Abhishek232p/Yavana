'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface PrivateEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const eventTypes = [
  'Intimate Celebration',
  'Corporate Retreat',
  'Creative Workshop',
  'Wedding Event',
  'Other',
];

export default function PrivateEventModal({
  open,
  onOpenChange,
}: PrivateEventModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    guests: '',
    date: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          guests: formData.guests ? parseInt(formData.guests, 10) : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          const firstError =
            data.errors[0]?.message || 'Please check your input.';
          toast({
            title: 'Validation Error',
            description: firstError,
            variant: 'destructive',
          });
        } else {
          toast({
            title: 'Submission Failed',
            description:
              data.message || 'Something went wrong. Please try again.',
            variant: 'destructive',
          });
        }
        return;
      }

      // Show success animation
      setShowSuccess(true);

      // Wait for animation, then close
      setTimeout(() => {
        onOpenChange(false);
        setShowSuccess(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          guests: '',
          date: '',
          message: '',
        });

        toast({
          title: 'Inquiry Received',
          description:
            'Thank you for reaching out. We will whisper back soon with details for your private gathering.',
        });
      }, 2500);
    } catch {
      toast({
        title: 'Connection Error',
        description:
          'Unable to reach our server. Please check your connection and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] sm:max-h-[90vh] overflow-y-auto bg-ivory-light border-gold/15 rounded-none sm:rounded-2xl p-0 w-full sm:w-auto h-full sm:h-auto sm:max-h-[90vh]">
        <div className="relative h-full sm:h-auto">
          {/* Top decorative element */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          {/* Lotus watermark background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
            <div className="absolute -right-12 -bottom-12">
              <Image
                src="/lotus-icon.png"
                alt=""
                width={300}
                height={300}
                className="rotate-12"
              />
            </div>
          </div>

          {/* Subtle background texture pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.015]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C4A96A' fill-opacity='1'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='none' stroke='%23C4A96A' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Candle animation in top-right corner */}
          <div className="absolute top-12 right-8 pointer-events-none z-20 opacity-30">
            <div className="relative w-3 h-8">
              {/* Flame */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-2.5 h-4 rounded-full bg-gradient-to-t from-amber-400/80 via-orange-300/60 to-yellow-200/40"
                style={{ animation: 'candle-flame 1.5s ease-in-out infinite' }}
              />
              {/* Wick */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-1.5 bg-charcoal/30" />
              {/* Wax */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-5 rounded-sm bg-ivory/80" />
              {/* Glow */}
              <div
                className="absolute -top-6 -left-2 w-7 h-7 rounded-full bg-amber-200/10 blur-sm"
                style={{ animation: 'warm-pulse 2s ease-in-out infinite' }}
              />
            </div>
          </div>

          {/* Close button — gold X */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 z-30 w-8 h-8 flex items-center justify-center text-gold/60 hover:text-gold transition-colors duration-300"
            aria-label="Close"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <line x1="2" y1="2" x2="14" y2="14" />
              <line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>

          {/* Success animation overlay */}
          {showSuccess && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-ivory-light/95 rounded-2xl">
              <div className="flex flex-col items-center gap-4">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#6B7B5E"
                    strokeWidth="2"
                    opacity="0.3"
                  />
                  <path
                    d="M20 32L28 40L44 24"
                    stroke="#6B7B5E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="50"
                    style={{
                      animation: 'checkmark-draw 0.8s ease-out forwards',
                    }}
                  />
                </svg>
                <p className="font-serif text-xl text-olive-dark tracking-wide">
                  We&apos;ll whisper back soon
                </p>
              </div>
            </div>
          )}

          <div className="relative z-10 p-6 sm:p-8 sm:p-10">
            <DialogHeader className="mb-6 sm:mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/lotus-icon.png"
                  alt="Lotus"
                  width={24}
                  height={24}
                  className="opacity-60"
                />
              </div>
              <DialogTitle className="font-serif text-2xl sm:text-3xl font-light text-charcoal tracking-wide">
                Private Gatherings
              </DialogTitle>
              <DialogDescription className="text-charcoal-light/60 text-xs sm:text-sm font-sans font-light mt-2">
                Tell us about your vision. We&apos;ll craft the perfect setting
                for your gathering.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="event-name"
                  className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                    focusedField === 'name'
                      ? '-translate-y-1 text-gold'
                      : ''
                  }`}
                >
                  Full Name
                </Label>
                <div className="relative">
                  <Input
                    id="event-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm transition-all duration-500 h-11 sm:h-9"
                    placeholder="Your full name"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="event-email"
                    className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                      focusedField === 'email'
                        ? '-translate-y-1 text-gold'
                        : ''
                    }`}
                  >
                    Email
                  </Label>
                  <div className="relative">
                    <Input
                      id="event-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm transition-all duration-500 h-11 sm:h-9"
                      placeholder="your@email.com"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="event-phone"
                    className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                      focusedField === 'phone'
                        ? '-translate-y-1 text-gold'
                        : ''
                    }`}
                  >
                    Phone
                  </Label>
                  <div className="relative">
                    <Input
                      id="event-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm transition-all duration-500 h-11 sm:h-9"
                      placeholder="+91 00000 00000"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                  </div>
                </div>
              </div>

              {/* Event Type */}
              <div className="space-y-2">
                <Label
                  htmlFor="event-type"
                  className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                    focusedField === 'eventType'
                      ? '-translate-y-1 text-gold'
                      : ''
                  }`}
                >
                  Event Type
                </Label>
                <div className="relative">
                  <select
                    id="event-type"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('eventType')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full h-11 sm:h-9 bg-ivory/60 border border-gold/15 rounded-none px-3 text-base sm:text-sm font-sans text-charcoal-light focus:border-gold focus:ring-0 focus:outline-none transition-all duration-500"
                  >
                    <option value="">Select event type</option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                </div>
              </div>

              {/* Expected Guests & Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="event-guests"
                    className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                      focusedField === 'guests'
                        ? '-translate-y-1 text-gold'
                        : ''
                    }`}
                  >
                    Expected Guests
                  </Label>
                  <div className="relative">
                    <Input
                      id="event-guests"
                      name="guests"
                      type="number"
                      min={1}
                      max={30}
                      value={formData.guests}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('guests')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm transition-all duration-500 h-11 sm:h-9"
                      placeholder="Up to 30 guests"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="event-date"
                    className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                      focusedField === 'date'
                        ? '-translate-y-1 text-gold'
                        : ''
                    }`}
                  >
                    Preferred Date
                  </Label>
                  <div className="relative">
                    <Input
                      id="event-date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('date')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm transition-all duration-500 h-11 sm:h-9"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label
                  htmlFor="event-message"
                  className={`text-xs tracking-[0.2em] uppercase font-sans text-charcoal-light transition-all duration-300 ${
                    focusedField === 'message'
                      ? '-translate-y-1 text-gold'
                      : ''
                  }`}
                >
                  Message
                </Label>
                <div className="relative">
                  <Textarea
                    id="event-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    rows={4}
                    maxLength={500}
                    className="bg-ivory/60 border-gold/15 rounded-none focus:border-gold focus:ring-0 font-sans text-base sm:text-sm resize-none transition-all duration-500 min-h-[120px] sm:min-h-0"
                    placeholder="Tell us about your vision..."
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold to-gold-light transition-all duration-700 focus-within:w-full" />
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-olive hover:bg-olive-dark text-ivory-light font-serif tracking-[0.15em] uppercase text-sm py-5 rounded-none transition-all duration-500 hover:shadow-[0_6px_30px_rgba(107,123,94,0.3)] disabled:opacity-60 btn-press min-h-[48px]"
                style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.08)' }}
              >
                {isSubmitting ? 'Sending...' : 'Send Your Inquiry'}
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
