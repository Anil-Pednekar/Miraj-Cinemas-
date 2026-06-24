import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Calendar, Star, Info, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Movie } from '../types';

interface HeroProps {
  movies: Movie[];
  onBookMovie: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
}

export default function Hero({ movies, onBookMovie, onSelectMovie }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTrailerUrl, setActiveTrailerUrl] = useState<string | null>(null);

  const featuredMovies = movies.filter(m => m.status === 'now-showing').slice(0, 4);

  useEffect(() => {
    if (activeTrailerUrl) return; // pause auto-change while watching trailer
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredMovies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredMovies.length, activeTrailerUrl]);

  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % featuredMovies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((currentIndex - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const currentMovie = featuredMovies[currentIndex];

  if (!currentMovie) return null;

  return (
    <div className="relative h-[65vh] w-full overflow-hidden bg-neutral-950 sm:h-[80vh]" id="cinematic-hero-slider">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Movie Banner Backdrop */}
          <img
            src={currentMovie.bannerUrl}
            alt={currentMovie.title}
            className="h-full w-full object-cover object-center brightness-[0.4] saturate-[1.2]"
            referrerPolicy="no-referrer"
          />
          {/* Luxury dark gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-neutral-950/25" />
        </motion.div>
      </AnimatePresence>

      {/* Floating Particles or beams (subtle decoration) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)]" />

      {/* Slide Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-neutral-800/80 bg-black/40 p-2.5 text-white/70 backdrop-blur-sm transition-all hover:bg-black/80 hover:text-white md:left-6"
        id="hero-slide-prev"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-neutral-800/80 bg-black/40 p-2.5 text-white/70 backdrop-blur-sm transition-all hover:bg-black/80 hover:text-white md:right-6"
        id="hero-slide-next"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-12 sm:px-12 md:pb-20 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMovie.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-2xl space-y-4"
            >
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-400 border border-amber-500/25">
                  ⭐ NOW SHOWING
                </span>
                <span className="rounded bg-neutral-800/80 px-2 py-0.5 text-xs font-semibold text-white/90">
                  {currentMovie.rating}
                </span>
                <span className="rounded bg-neutral-800/80 px-2 py-0.5 text-xs font-semibold text-white/90">
                  {currentMovie.duration}
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold ml-2">
                  <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
                  <span>{currentMovie.ratingScore}</span>
                  <span className="text-[10px] text-neutral-400 font-normal">({currentMovie.votes})</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                {currentMovie.title}
              </h1>

              {/* Genre Pills */}
              <div className="flex flex-wrap gap-1.5">
                {currentMovie.genre.map((g, idx) => (
                  <span key={idx} className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-0.5 text-xs text-neutral-300">
                    {g}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="line-clamp-3 text-sm text-neutral-300 leading-relaxed drop-shadow">
                {currentMovie.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onBookMovie(currentMovie)}
                  className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3.5 text-sm font-black text-black shadow-lg shadow-amber-500/20 transition-all duration-300 hover:scale-105 active:scale-95"
                  id={`hero-book-${currentMovie.id}`}
                >
                  <Calendar className="h-4.5 w-4.5" />
                  <span>BOOK TICKETS NOW</span>
                </button>

                <button
                  onClick={() => setActiveTrailerUrl(currentMovie.trailerUrl)}
                  className="group flex items-center justify-center gap-2 rounded-2xl border border-neutral-700 bg-black/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-neutral-900 hover:border-neutral-500"
                  id={`hero-trailer-${currentMovie.id}`}
                >
                  <Play className="h-4 w-4 fill-current text-amber-400 group-hover:scale-110 transition" />
                  <span>WATCH TRAILER</span>
                </button>

                <button
                  onClick={() => onSelectMovie(currentMovie)}
                  className="flex items-center justify-center p-3.5 rounded-2xl border border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:text-white hover:border-neutral-700 transition"
                  id={`hero-info-${currentMovie.id}`}
                  title="More Information"
                >
                  <Info className="h-4.5 w-4.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="mt-8 flex gap-2">
            {featuredMovies.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-8 bg-amber-400' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
                }`}
                id={`hero-dot-${idx}`}
              />
            ))}
          </div>
        </div>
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
                id="close-trailer-modal"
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
    </div>
  );
}
