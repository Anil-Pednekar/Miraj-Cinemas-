import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Bell, Play, CheckCircle2, X, Clock } from 'lucide-react';
import { Movie } from '../types';
interface ComingSoonProps {
  movies: Movie[];
  theme?: 'dark' | 'light';
  onSelectMovie: (movie: Movie) => void;
}

export default function ComingSoon({ movies, theme = 'dark', onSelectMovie }: ComingSoonProps) {
  const [notifications, setNotifications] = useState<Record<string, boolean>>({});
  const [activeTrailerUrl, setActiveTrailerUrl] = useState<string | null>(null);

  const comingSoonMovies = movies.filter(m => m.status === 'coming-soon');
  const isDark = theme === 'dark';

  const toggleNotification = (id: string) => {
    setNotifications((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (comingSoonMovies.length === 0) return null;

  return (
    <section
      className={`relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}
      id="coming-soon-section"
    >
      {/* Section Header */}
      <div className={`flex items-end justify-between border-b pb-4 mb-8 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-5 rounded-full bg-amber-500" />
            <h2 className={`font-serif text-xl font-black tracking-tight sm:text-2xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
              COMING <span className="text-amber-500">SOON</span>
            </h2>
          </div>
          <p className={`mt-1 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
            Highly anticipated cinematic arrivals coming to Miraj Cinemas.
          </p>
        </div>
      </div>

      {/* Grid — 2 cols on sm, 3 on md, 4 on lg */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
        {comingSoonMovies.map((movie) => {
          const isNotified = !!notifications[movie.id];
          return (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ${
                isDark
                  ? 'border-neutral-800 bg-neutral-950 hover:border-amber-500/30 hover:shadow-[0_8px_24px_rgba(245,158,11,0.08)]'
                  : 'border-zinc-200 bg-white hover:border-amber-500/25 hover:shadow-[0_8px_20px_rgba(245,158,11,0.06)] shadow-sm'
              }`}
              id={`coming-soon-card-${movie.id}`}
            >
              {/* Poster — fixed aspect ratio, images never crop or distort */}
              <div className="relative w-full overflow-hidden rounded-t-xl bg-neutral-900" style={{ paddingBottom: '150%' }}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Format Badge */}
                <span className="absolute top-2 left-2 rounded bg-black/80 px-1.5 py-0.5 text-[9px] font-bold text-amber-400 backdrop-blur-sm">
                  {movie.formats[0]}
                </span>

                {/* Release Date */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-amber-400 flex-shrink-0" />
                  <span className="text-[9px] font-bold text-amber-400 truncate">{movie.releaseDate}</span>
                </div>

                {/* Trailer play button overlay */}
                <button
                  onClick={() => setActiveTrailerUrl(movie.trailerUrl)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  id={`coming-soon-trailer-${movie.id}`}
                  title="Watch Trailer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/90 text-black shadow-lg">
                    <Play className="h-4 w-4 fill-current translate-x-0.5" />
                  </div>
                </button>
              </div>

              {/* Info */}
              <div className="p-3 space-y-2">
                <h3 className={`font-serif text-xs font-bold tracking-tight leading-tight line-clamp-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {movie.title}
                </h3>

                <div className={`flex items-center gap-1 text-[9px] ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>
                  <Clock className="h-2.5 w-2.5" />
                  <span>{movie.duration}</span>
                  <span>•</span>
                  <span className="truncate">{movie.genre[0]}</span>
                </div>

                {/* Actions */}
                <div className="mt-2 flex gap-1.5 w-full">
                  <button
                    onClick={() => onSelectMovie(movie)}
                    className={`flex-1 rounded-lg border py-1.5 text-[10px] font-bold transition-all ${
                      isDark
                        ? 'border-neutral-800 bg-neutral-900/60 text-neutral-350 hover:text-white hover:border-neutral-700'
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:text-zinc-950 text-zinc-600'
                    }`}
                    id={`coming-soon-details-btn-${movie.id}`}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => toggleNotification(movie.id)}
                    className={`flex-1 flex items-center justify-center gap-1 rounded-lg border py-1.5 text-[10px] font-semibold transition-all ${
                      isNotified
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                        : isDark
                          ? 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                    }`}
                    id={`coming-soon-notify-${movie.id}`}
                  >
                    {isNotified ? (
                      <>
                        <CheckCircle2 className="h-2.5 w-2.5 text-amber-400 animate-pulse" />
                        <span>Notified!</span>
                      </>
                    ) : (
                      <>
                        <Bell className="h-2.5 w-2.5" />
                        <span>Notify</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Trailer Modal */}
      <AnimatePresence>
        {activeTrailerUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTrailerUrl(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-500/35 bg-black p-1 shadow-2xl"
            >
              <button
                onClick={() => setActiveTrailerUrl(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white/80 transition hover:bg-black hover:text-white"
                id="close-coming-soon-trailer"
              >
                <X className="h-5 w-5" />
              </button>
              <video
                src={activeTrailerUrl}
                className="h-full w-full object-contain"
                controls
                autoPlay
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
