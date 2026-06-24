import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Ticket, Clock, Play } from 'lucide-react';
import { Movie } from '../types';

interface NowShowingProps {
  movies: Movie[];
  onBookMovie: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  theme?: 'dark' | 'light';
}

export default function NowShowing({ movies, onBookMovie, onSelectMovie, theme = 'dark' }: NowShowingProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const showingMovies = movies.filter(m => m.status === 'now-showing');
  const isDark = theme === 'dark';

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = 280;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative mx-auto max-w-7xl px-2 py-10 sm:px-4 lg:px-6" id="now-showing-section">
      {/* Section Header */}
      <div className={`flex items-end justify-between border-b pb-4 mb-6 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-5 rounded-full bg-amber-500" />
            <h2 className={`font-serif text-xl font-black tracking-tight sm:text-2xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
              NOW <span className="text-amber-500">SHOWING</span>
            </h2>
          </div>
          <p className={`mt-1 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Browse the latest movies playing at Miraj Cinemas.</p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className={`rounded-xl border p-2 transition ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:bg-neutral-800 hover:text-white'
                : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 shadow-sm'
            }`}
            id="now-showing-scroll-left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className={`rounded-xl border p-2 transition ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:bg-neutral-800 hover:text-white'
                : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 shadow-sm'
            }`}
            id="now-showing-scroll-right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Movies Carousel — Smaller Cards */}
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none' }}
      >
        {showingMovies.map((movie) => (
          <div
            key={movie.id}
            className="w-[185px] shrink-0 snap-start"
            id={`movie-card-container-${movie.id}`}
          >
            <motion.div
              whileHover={{ y: -6, scale: 1.03 }}
              transition={{ duration: 0.25 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 ${
                isDark
                  ? 'border-neutral-800 bg-neutral-950 hover:border-amber-500/40 hover:shadow-[0_8px_24px_rgba(245,158,11,0.12)]'
                  : 'border-zinc-200 bg-white shadow-sm hover:border-amber-500/40 hover:shadow-[0_8px_24px_rgba(245,158,11,0.08)]'
              }`}
            >
              {/* Poster Image — fixed aspect ratio, no overflow distortion */}
              <div
                onClick={() => onSelectMovie(movie)}
                className="relative w-full cursor-pointer overflow-hidden rounded-t-xl bg-neutral-900"
                style={{ paddingBottom: '150%' }}
              >
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Dark gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-2 right-2 flex items-center gap-0.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[9px] font-bold text-amber-400 backdrop-blur-sm border border-amber-500/10">
                  <Star className="h-2.5 w-2.5 fill-current" />
                  <span>{movie.ratingScore}</span>
                </div>

                {/* Bottom badges */}
                <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
                  <span className="rounded bg-black/85 px-1.5 py-0.5 text-[8px] font-semibold text-white/95">
                    {movie.rating}
                  </span>
                  <span className="rounded bg-amber-500/90 px-1.5 py-0.5 text-[8px] font-bold text-black uppercase">
                    {movie.formats[0]}
                  </span>
                </div>

                {/* Play overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/90 text-black shadow-lg">
                    <Play className="h-4 w-4 fill-current translate-x-0.5" />
                  </div>
                </div>
              </div>

              {/* Movie Info */}
              <div className="flex flex-1 flex-col justify-between p-2.5">
                <div>
                  <h3
                    onClick={() => onSelectMovie(movie)}
                    className={`cursor-pointer font-serif text-xs font-bold tracking-tight transition line-clamp-1 leading-tight ${
                      isDark ? 'text-white hover:text-amber-400' : 'text-zinc-900 hover:text-amber-600'
                    }`}
                  >
                    {movie.title}
                  </h3>

                  {/* Metadata */}
                  <div className={`mt-1 flex items-center gap-1 text-[10px] ${isDark ? 'text-neutral-500' : 'text-zinc-500'}`}>
                    <Clock className="h-2.5 w-2.5 flex-shrink-0" />
                    <span className="truncate">{movie.duration}</span>
                    <span className="text-neutral-600">•</span>
                    <span className="truncate">{movie.genre[0]}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-2.5 flex gap-1.5 w-full">
                  <button
                    onClick={() => onSelectMovie(movie)}
                    className={`flex-1 rounded-lg border py-2 text-[10px] font-bold transition-all ${
                      isDark
                        ? 'border-neutral-800 bg-neutral-900/60 text-neutral-350 hover:text-white hover:border-neutral-700'
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:text-zinc-950 text-zinc-600'
                    }`}
                    id={`movie-details-btn-${movie.id}`}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => onBookMovie(movie)}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 py-2 text-[10px] font-bold text-black transition-all hover:shadow-[0_0_12px_rgba(245,158,11,0.25)] active:scale-95"
                    id={`movie-book-btn-${movie.id}`}
                  >
                    <Ticket className="h-3 w-3" />
                    <span>Book Now</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
