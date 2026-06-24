import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Shield, Star, Calendar, ChevronLeft, ArrowLeft } from 'lucide-react';
import { Movie, Cinema, Showtime } from '../types';
import { getCinemasForLocation, getMoviesForCinema, getShowtimesForMovieAndCinema } from '../data';

interface ShowtimeSelectorProps {
  movie: Movie;
  selectedCity: string;
  selectedLocality: string;
  onBack: () => void;
  onSelectShowtime: (cinema: Cinema, showtime: Showtime) => void;
  cinemaRestriction?: Cinema | null;
  theme?: 'dark' | 'light';
}

export default function ShowtimeSelector({ 
  movie, 
  selectedCity, 
  selectedLocality, 
  onBack, 
  onSelectShowtime, 
  cinemaRestriction = null,
  theme = 'dark' 
}: ShowtimeSelectorProps) {
  // Generate dates starting today: 2026-06-23
  const dates = [
    { label: 'TODAY', day: '23', month: 'Jun', key: 'day1' },
    { label: 'TOMORROW', day: '24', month: 'Jun', key: 'day2' },
    { label: 'THU', day: '25', month: 'Jun', key: 'day3' },
    { label: 'FRI', day: '26', month: 'Jun', key: 'day4' },
    { label: 'SAT', day: '27', month: 'Jun', key: 'day5' },
    { label: 'SUN', day: '28', month: 'Jun', key: 'day6' }
  ];

  const [selectedDateKey, setSelectedDateKey] = useState('day1');
  const [selectedFormatFilter, setSelectedFormatFilter] = useState('ALL');
  const isDark = theme === 'dark';

  // Filter formats based on movie capability
  const availableFormats = ['ALL', ...movie.formats];

  return (
    <div className={`relative min-h-screen pb-20 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="showtime-selector-view">
      {/* Mini Movie Banner Header */}
      <div className={`border-b py-6 ${isDark ? 'border-neutral-900 bg-neutral-900/40' : 'border-zinc-200 bg-white shadow-sm'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className={`rounded-xl border p-2.5 transition ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-700'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
                id="showtime-back-btn"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Booking Tickets For</span>
                <h1 className={`font-serif text-xl font-black sm:text-2xl ${isDark ? 'text-white' : 'text-zinc-900'}`}>{movie.title}</h1>
                <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  {movie.duration} • {movie.genre.join(', ')} • {movie.rating} • {selectedCity}
                </p>
              </div>
            </div>
            {/* Quick format selector */}
            <div className="flex flex-wrap gap-1">
              {availableFormats.map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormatFilter(fmt)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                    selectedFormatFilter === fmt
                      ? 'bg-amber-500 text-black'
                      : isDark
                        ? 'border border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
                  }`}
                  id={`showtime-format-${fmt}`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Date Selector Segment */}
      <div className={`border-b py-4 ${isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white/50 backdrop-blur-sm'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {dates.map((d) => {
              const isSelected = selectedDateKey === d.key;
              return (
                <button
                  key={d.key}
                  onClick={() => setSelectedDateKey(d.key)}
                  className={`flex flex-col items-center min-w-[76px] rounded-xl border py-2.5 transition-all ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/10 text-amber-500 dark:text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                      : isDark
                        ? 'border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:border-neutral-800 hover:text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-350 hover:bg-zinc-100 shadow-sm'
                  }`}
                  id={`showtime-date-${d.key}`}
                >
                  <span className="text-[9px] font-bold tracking-widest uppercase">{d.label}</span>
                  <span className="text-lg font-black mt-0.5">{d.day}</span>
                  <span className={`text-[10px] uppercase font-semibold ${isDark ? 'text-neutral-500' : 'text-zinc-550'}`}>{d.month}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Theatres Listing & Grid */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Availability Legend */}
        <div className={`flex flex-wrap items-center justify-end gap-4 pb-4 mb-6 border-b text-xs ${
          isDark ? 'border-neutral-900 text-neutral-400' : 'border-zinc-200 text-zinc-600'
        }`}>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span>Filling Fast</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span>Almost Full</span>
          </div>
        </div>

        <div className="space-y-6">
          {getCinemasForLocation(selectedCity, selectedLocality).filter(cinema => {
            if (cinemaRestriction && cinema.id !== cinemaRestriction.id) return false;
            const moviesInCinema = getMoviesForCinema(cinema.id);
            return moviesInCinema.some(m => m.id === movie.id);
          }).map((cinema) => {
            // Get mock showtimes for this pair
            const showtimes = getShowtimesForMovieAndCinema(movie.id, cinema.id);
            const filteredShowtimes = selectedFormatFilter === 'ALL'
              ? showtimes
              : showtimes.filter(st => st.format.includes(selectedFormatFilter));

            if (filteredShowtimes.length === 0) return null;

            return (
              <motion.div
                key={cinema.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl border p-5 md:p-6 shadow-xl transition-all ${
                  isDark
                    ? 'border-neutral-900 bg-neutral-950 shadow-black/40'
                    : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-md'
                }`}
                id={`cinema-showtimes-${cinema.id}`}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  
                  {/* Left Block: Cinema Address & Features */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-500" />
                      <div>
                        <h3 className={`font-serif text-base font-bold transition cursor-pointer ${
                          isDark ? 'text-white hover:text-amber-400' : 'text-zinc-900 hover:text-amber-500'
                        }`}>
                          {cinema.name}
                        </h3>
                        <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>{cinema.location}</p>
                        <p className="text-[11px] font-semibold text-amber-500/80 mt-0.5">{cinema.distance}</p>
                      </div>
                    </div>

                    {/* Features/Amenities Pills */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {cinema.amenities.map((amenity, idx) => (
                        <span key={idx} className={`rounded-md px-2 py-0.5 text-[9px] font-medium ${
                          isDark ? 'bg-neutral-900 text-neutral-300' : 'bg-zinc-100 text-zinc-600 border border-zinc-200/50'
                        }`}>
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Block: Showtime Timing Chips */}
                  <div className="lg:col-span-8 flex flex-col justify-center">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                      {filteredShowtimes.map((st) => {
                        let textClass = 'text-emerald-400';
                        let borderClass = 'border-emerald-500/30';
                        let bgClass = 'bg-emerald-500/5 hover:bg-emerald-500/20';

                        if (st.availability === 'filling-fast') {
                          textClass = 'text-amber-400';
                          borderClass = 'border-amber-500/30';
                          bgClass = 'bg-amber-500/5 hover:bg-amber-500/20';
                        } else if (st.availability === 'almost-full') {
                          textClass = 'text-rose-400';
                          borderClass = 'border-rose-500/30';
                          bgClass = 'bg-rose-500/5 hover:bg-rose-500/20';
                        }

                        return (
                          <button
                            key={st.id}
                            onClick={() => onSelectShowtime(cinema, st)}
                            className={`group flex flex-col items-center justify-center rounded-xl border p-3 text-center transition-all duration-300 hover:scale-[1.03] active:scale-95 ${borderClass} ${bgClass}`}
                            id={`timing-${st.id}`}
                          >
                            <span className={`text-sm font-bold transition ${isDark ? 'text-white group-hover:text-amber-400' : 'text-zinc-800 group-hover:text-amber-600'}`}>
                              {st.time}
                            </span>
                            <span className={`text-[10px] font-semibold mt-1 uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              {st.format}
                            </span>
                            <span className={`text-[9px] font-black mt-1.5 uppercase ${textClass}`}>
                              ₹{st.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
