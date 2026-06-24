import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Sparkles, Star, Ticket, CheckCircle } from 'lucide-react';
import { EVENTS } from '../data';

interface EventsProps {
  theme?: 'dark' | 'light';
}

export default function Events({ theme = 'dark' }: EventsProps) {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'concert' | 'sports' | 'comedy' | 'play'>('all');
  const [bookedEventId, setBookedEventId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const isDark = theme === 'dark';

  const filterTabs = [
    { id: 'all', label: 'All Entertainment' },
    { id: 'concert', label: 'Concerts' },
    { id: 'sports', label: 'Live Sports' },
    { id: 'comedy', label: 'Comedy Nights' },
    { id: 'play', label: 'Theatre Plays' }
  ];

  const filteredEvents = activeCategoryFilter === 'all'
    ? EVENTS
    : EVENTS.filter(e => e.category === activeCategoryFilter);

  const handleBookEvent = (id: string) => {
    setBookedEventId(id);
    setTimeout(() => {
      setBookedEventId(null);
      setSuccessToast('Event ticket booked! You will receive confirmation details shortly.');
      setTimeout(() => setSuccessToast(null), 4000);
    }, 1500);
  };

  return (
    <div className={`relative min-h-screen px-4 py-16 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="events-page-view">
      
      {/* Decorative backdrop gradients */}
      <div className="absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-amber-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className={`border-b pb-6 mb-12 text-center max-w-2xl mx-auto ${
          isDark ? 'border-neutral-900' : 'border-zinc-200'
        }`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 dark:text-amber-400 mb-3">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>Beyond Cinema</span>
          </div>
          <h1 className={`font-serif text-3xl font-black tracking-tight sm:text-5xl ${
            isDark ? 'text-white' : 'text-zinc-900'
          }`}>
            Live <span className="text-amber-500 dark:text-amber-400">Events & Screenings</span>
          </h1>
          <p className={`mt-3 text-sm ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
            Immerse yourself in spectacular concerts, cheer during live stadiums screenings, and share massive laughter in our acoustic theater spaces.
          </p>
        </div>

        {/* Filter categories tabs */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-6 mb-10 scrollbar-none">
          {filterTabs.map((tab) => {
            const isSelected = activeCategoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryFilter(tab.id as any)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-amber-500 text-black font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : isDark
                      ? 'border border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:text-white'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
                }`}
                id={`event-tab-${tab.id}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Masonry-like dynamic cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredEvents.map((event) => {
            const isBookingThis = bookedEventId === event.id;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3.5 transition ${
                  isDark
                    ? 'border-neutral-900 bg-neutral-950 hover:border-amber-500/20 hover:shadow-[0_10px_30px_rgba(245,158,11,0.05)]'
                    : 'border-zinc-200 bg-white hover:border-amber-500/30 shadow-sm hover:shadow-md'
                }`}
                id={`event-card-${event.id}`}
              >
                
                {/* Event Image */}
                <div className={`relative aspect-video w-full overflow-hidden rounded-xl ${
                  isDark ? 'bg-neutral-900' : 'bg-zinc-100'
                }`}>
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-350 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-2.5 left-2.5 rounded-lg bg-black/85 px-2.5 py-1 text-[9px] font-bold text-amber-400 border border-amber-500/15 uppercase">
                    {event.category}
                  </span>
                </div>

                {/* Event text info */}
                <div className="mt-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-500">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{event.date}</span>
                    </div>

                    <h3 className={`font-serif text-sm font-bold tracking-tight line-clamp-1 group-hover:text-amber-500 transition ${
                      isDark ? 'text-white' : 'text-zinc-900'
                    }`}>
                      {event.title}
                    </h3>

                    <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
                      <MapPin className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>

                    {/* Quality rating score */}
                    <div className="flex items-center gap-1 text-xs text-amber-500 dark:text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span className="font-semibold">{event.rating}</span>
                    </div>
                  </div>

                  {/* Pricing and Book Tickets CTA */}
                  <div className={`mt-6 flex items-center justify-between border-t pt-3 ${
                    isDark ? 'border-neutral-900' : 'border-zinc-100'
                  }`}>
                    <div>
                      <span className="text-[9px] text-zinc-500 block uppercase font-bold">Tickets from</span>
                      <span className={`font-mono text-sm font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>₹{event.price}</span>
                    </div>

                    <button
                      onClick={() => handleBookEvent(event.id)}
                      disabled={isBookingThis}
                      className="flex items-center justify-center gap-1 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400 transition"
                      id={`event-book-btn-${event.id}`}
                    >
                      {isBookingThis ? (
                        <>
                          <CheckCircle className="h-3.5 w-3.5 animate-pulse" />
                          <span>Secured</span>
                        </>
                      ) : (
                        <>
                          <Ticket className="h-3.5 w-3.5" />
                          <span>Book Entry</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Elegant Toast Alert */}
      {successToast && (
        <div className={`fixed top-24 left-1/2 z-50 -translate-x-1/2 rounded-2xl border px-6 py-4 text-xs font-bold shadow-[0_0_30px_rgba(212,175,55,0.25)] backdrop-blur-md flex items-center gap-3 animate-bounce ${
          isDark ? 'border-amber-500/30 bg-neutral-900/90 text-white' : 'border-amber-500/50 bg-white/95 text-zinc-900'
        }`}>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-black">
            <CheckCircle className="h-4 w-4" />
          </div>
          <span className="tracking-wide">{successToast}</span>
        </div>
      )}

    </div>
  );
}
