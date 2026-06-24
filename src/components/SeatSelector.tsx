import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Info, ZoomIn, ZoomOut, ArrowLeft, RefreshCw, Layers } from 'lucide-react';
import { Movie, Cinema, Showtime, Seat } from '../types';
import { generateSeatsForShowtime } from '../data';

interface SeatSelectorProps {
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  onBack: () => void;
  onConfirmSeats: (seats: Seat[]) => void;
  theme?: 'dark' | 'light';
}

export default function SeatSelector({ movie, cinema, showtime, onBack, onConfirmSeats, theme = 'dark' }: SeatSelectorProps) {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  
  // Interactive zoom & pan states
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const dragStartRef = React.useRef<{ x: number; y: number } | null>(null);

  // Keep refs up-to-date to avoid stale closures in raw event listeners
  const zoomLevelRef = React.useRef(zoomLevel);
  const panRef = React.useRef(pan);

  useEffect(() => {
    zoomLevelRef.current = zoomLevel;
  }, [zoomLevel]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  const [warning, setWarning] = useState<string | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const freshSeats = generateSeatsForShowtime(showtime.id);
    setSeats(freshSeats);
    setSelectedSeats([]);
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  }, [showtime.id]);

  const handleSelectSeat = (seat: Seat) => {
    if (seat.status === 'booked') return;
    const isAlreadySelected = selectedSeats.find(s => s.id === seat.id);
    if (isAlreadySelected) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
      setSeats(seats.map(s => s.id === seat.id ? { ...s, status: 'available' } : s));
    } else {
      if (selectedSeats.length >= 10) {
        setWarning('You can select a maximum of 10 seats per booking.');
        setTimeout(() => setWarning(null), 3000);
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
      setSeats(seats.map(s => s.id === seat.id ? { ...s, status: 'selected' } : s));
    }
  };

  const handleReset = () => {
    setSelectedSeats([]);
    setSeats(generateSeatsForShowtime(showtime.id));
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragStartRef.current) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y
    });
  };

  const handleMouseUpOrLeave = () => {
    dragStartRef.current = null;
    setIsDragging(false);
  };

  // Hook up non-passive event listeners for wheel (zoom) and touch pinch-to-zoom / pan
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let touchStartDistLocal: number | null = null;
    let touchDragStartLocal: { x: number; y: number } | null = null;

    const handleWheelRaw = (e: WheelEvent) => {
      e.preventDefault(); // Stop native page scrolling when scrolling inside the container
      const zoomFactor = e.ctrlKey ? 0.02 : 0.04;
      const direction = e.deltaY < 0 ? 1 : -1;
      setZoomLevel(prev => Math.min(1.8, Math.max(0.7, prev + direction * zoomFactor)));
    };

    const handleTouchStartRaw = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      // Allow tapping on seat buttons without panning/zooming interference
      if (target.closest('button')) return;

      if (e.touches.length === 2) {
        touchStartDistLocal = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      } else if (e.touches.length === 1) {
        touchDragStartLocal = {
          x: e.touches[0].clientX - panRef.current.x,
          y: e.touches[0].clientY - panRef.current.y
        };
        setIsDragging(true);
      }
    };

    const handleTouchMoveRaw = (e: TouchEvent) => {
      if (e.touches.length === 2 && touchStartDistLocal !== null) {
        e.preventDefault(); // Prevent double-finger pinch page zoom
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = dist / touchStartDistLocal;
        const scaleChange = factor - 1;
        setZoomLevel(prev => Math.min(1.8, Math.max(0.7, prev + scaleChange * 0.5)));
        touchStartDistLocal = dist;
      } else if (e.touches.length === 1 && touchDragStartLocal !== null) {
        // Prevent body scrolling only if we are zoomed in
        if (zoomLevelRef.current > 1) {
          e.preventDefault();
        }
        setPan({
          x: e.touches[0].clientX - touchDragStartLocal.x,
          y: e.touches[0].clientY - touchDragStartLocal.y
        });
      }
    };

    const handleTouchEndRaw = () => {
      touchStartDistLocal = null;
      touchDragStartLocal = null;
      setIsDragging(false);
    };

    container.addEventListener('wheel', handleWheelRaw, { passive: false });
    container.addEventListener('touchstart', handleTouchStartRaw, { passive: false });
    container.addEventListener('touchmove', handleTouchMoveRaw, { passive: false });
    container.addEventListener('touchend', handleTouchEndRaw, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheelRaw);
      container.removeEventListener('touchstart', handleTouchStartRaw);
      container.removeEventListener('touchmove', handleTouchMoveRaw);
      container.removeEventListener('touchend', handleTouchEndRaw);
    };
  }, []);

  const totalAmount = selectedSeats.reduce((acc, s) => acc + s.price, 0);

  // Group seats by row, maintaining proper order
  const allRows: string[] = Array.from(new Set(seats.map(s => s.row)));

  // Correct screen-to-back category ordering (A-D Regular, E-H Premium, J-K VIP)
  const regularRows = allRows.filter((r): r is string => ['A', 'B', 'C', 'D'].includes(r));
  const premiumRows = allRows.filter((r): r is string => ['E', 'F', 'G', 'H'].includes(r));
  const vipRows = allRows.filter((r): r is string => ['J', 'K'].includes(r));

  const renderSeat = (seat: Seat, seatIdx: number) => {
    const isSelected = selectedSeats.some(s => s.id === seat.id);
    const isBooked = seat.status === 'booked';
    const isVIP = seat.category === 'VIP';
    const isPremium = seat.category === 'Premium';

    const isLeftGap = seatIdx === 4;
    const isRightGap = seatIdx === 10;

    let seatColor = '';
    if (isBooked) {
      seatColor = isDark
        ? 'bg-neutral-900 border-neutral-800 text-neutral-700 cursor-not-allowed'
        : 'bg-zinc-200 border-zinc-300 text-zinc-400 cursor-not-allowed';
    } else if (isSelected) {
      seatColor = 'bg-amber-500 border-amber-400 text-black font-extrabold shadow-[0_0_10px_rgba(245,158,11,0.5)] scale-110';
    } else if (isVIP) {
      seatColor = isDark
        ? 'bg-violet-900/40 border-violet-500/40 hover:bg-violet-500/30 hover:border-violet-400 text-violet-300 hover:text-violet-100'
        : 'bg-violet-50 border-violet-300 text-violet-700 hover:bg-violet-100 hover:border-violet-400';
    } else if (isPremium) {
      seatColor = isDark
        ? 'bg-blue-900/30 border-blue-500/35 hover:bg-blue-500/25 hover:border-blue-400 text-blue-400'
        : 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 hover:border-blue-400';
    } else {
      seatColor = isDark
        ? 'bg-neutral-800/80 border-neutral-700 hover:border-amber-500/50 hover:bg-neutral-700 text-neutral-300'
        : 'bg-zinc-100 border-zinc-300 hover:border-amber-400/60 hover:bg-zinc-200 text-zinc-600';
    }

    return (
      <React.Fragment key={seat.id}>
        <button
          onClick={() => handleSelectSeat(seat)}
          disabled={isBooked}
          className={`flex h-6 w-6 items-center justify-center rounded border text-[8px] font-bold transition-all duration-150 ${seatColor}`}
          title={`Seat ${seat.id} — ${seat.category} — ₹${seat.price}`}
          id={`seat-${seat.id}`}
        >
          {isBooked ? '✕' : seat.number}
        </button>
        {isLeftGap && <div className="w-6 shrink-0" />}
        {isRightGap && <div className="w-6 shrink-0" />}
      </React.Fragment>
    );
  };

  const renderSection = (
    sectionRows: string[],
    label: string,
    badgeClass: string
  ) => {
    if (sectionRows.length === 0) return null;
    return (
      <div className="space-y-1.5">
        {/* Section divider label */}
        <div className={`flex items-center gap-3 py-1`}>
          <div className={`h-px flex-1 ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
          <span className={`rounded-full px-3 py-0.5 text-[9px] font-black uppercase tracking-widest border ${badgeClass}`}>
            {label}
          </span>
          <div className={`h-px flex-1 ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
        </div>
        {sectionRows.map(row => {
          const rowSeats = seats.filter(s => s.row === row);
          return (
            <div key={row} className="flex items-center justify-center gap-1.5">
              {/* Row Label L */}
              <span className={`w-5 text-right font-mono text-[10px] font-bold ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>
                {row}
              </span>
              {/* Seats */}
              <div className="flex gap-1">
                {rowSeats.map((seat, seatIdx) => renderSeat(seat, seatIdx))}
              </div>
              {/* Row Label R */}
              <span className={`w-5 text-left font-mono text-[10px] font-bold ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>
                {row}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`relative min-h-screen pb-24 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="seat-selector-view">

      {/* Header */}
      <div className={`border-b py-4 ${isDark ? 'border-neutral-900 bg-neutral-900/40' : 'border-zinc-200 bg-white shadow-sm'}`}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className={`rounded-xl border p-2.5 transition ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-700'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 shadow-sm'
                }`}
                id="seats-back-btn"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Step 3 — Pick Your Seats</span>
                <h1 className={`font-serif text-base font-black sm:text-lg ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {movie.title} <span className={`font-sans font-normal text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>({showtime.format})</span>
                </h1>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  {cinema.name} <span className="text-amber-500 font-semibold">• {showtime.time}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div>
                <span className={`block text-[9px] font-semibold uppercase ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Selected</span>
                <span className={`font-mono text-xs font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  {selectedSeats.length > 0 ? selectedSeats.map(s => s.id).join(', ') : 'None'}
                </span>
              </div>
              <div className={`h-6 w-px hidden sm:block ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
              <div>
                <span className={`block text-[9px] font-semibold uppercase ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Total</span>
                <span className="text-sm font-black text-amber-500">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={handleReset}
                disabled={selectedSeats.length === 0}
                className={`rounded-xl border p-2 transition disabled:opacity-30 ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                    : 'border-zinc-200 bg-white text-zinc-500 hover:text-zinc-900 shadow-sm'
                }`}
                title="Reset Selection"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Seat Map */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">

        {/* ── SCREEN at the TOP ── */}
        <div className="relative mx-auto max-w-2xl pb-10 pt-2 text-center">
          {/* Glow behind screen */}
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-3 w-[90%] rounded-full blur-xl ${isDark ? 'bg-amber-500/20' : 'bg-amber-400/25'}`} />
          {/* Curved screen SVG */}
          <svg className="w-full" viewBox="0 0 600 36" fill="none">
            <defs>
              <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="1" />
                <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.6" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path d="M 30 30 Q 300 2 570 30" stroke="url(#sg)" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <span className={`text-[10px] uppercase tracking-[0.3em] font-extrabold mt-1 block ${isDark ? 'text-amber-500/70' : 'text-amber-600/80'}`}>
            ◀ SCREEN — ALL EYES HERE ▶
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="mb-6 flex justify-center gap-2">
          <button
            onClick={() => setZoomLevel(Math.max(0.7, zoomLevel - 0.1))}
            className={`flex items-center gap-1 rounded-lg border px-3 py-1 text-xs transition-all ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:text-white'
                : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
            }`}
          >
            <ZoomOut className="h-3.5 w-3.5" />
            <span>Zoom Out</span>
          </button>
          <button
            onClick={() => setZoomLevel(Math.min(1.8, zoomLevel + 0.1))}
            className={`flex items-center gap-1 rounded-lg border px-3 py-1 text-xs transition-all ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:text-white'
                : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
            }`}
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span>Zoom In</span>
          </button>
        </div>

        {/* Legend */}
        <div className={`flex flex-wrap items-center justify-center gap-5 pb-5 mb-6 border-b text-[10px] ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
          {[
            { label: 'VIP Recliner', bg: isDark ? 'bg-violet-900/40 border-violet-500/40 text-violet-300' : 'bg-violet-50 border-violet-300 text-violet-700' },
            { label: 'Premium Luxe', bg: isDark ? 'bg-blue-900/30 border-blue-500/35 text-blue-400' : 'bg-blue-50 border-blue-300 text-blue-700' },
            { label: 'Regular', bg: isDark ? 'bg-neutral-800 border-neutral-700 text-neutral-300' : 'bg-zinc-100 border-zinc-300 text-zinc-600' },
            { label: 'Selected', bg: 'bg-amber-500 border-amber-400 text-black' },
            { label: 'Booked', bg: isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-700' : 'bg-zinc-200 border-zinc-300 text-zinc-400' },
          ].map(({ label, bg }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`h-5 w-5 rounded border flex items-center justify-center text-[8px] font-bold ${bg}`}>
                {label === 'Booked' ? '✕' : label === 'Selected' ? '✓' : ''}
              </div>
              <span className={isDark ? 'text-neutral-400' : 'text-zinc-500'}>{label}</span>
            </div>
          ))}
        </div>

        {/* ── Scrollable Seat Grid ── */}
        <div
          ref={containerRef}
          className="overflow-x-auto pb-6 cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        >
          <div
            className="mx-auto space-y-6"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
              transformOrigin: 'top center',
              width: 'max-content',
              minWidth: '100%',
              transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
              willChange: 'transform',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden'
            }}
          >
            {/* Regular Section — closest to screen */}
            {renderSection(
              regularRows,
              '🎬 Regular Plush — ₹250+',
              isDark
                ? 'border-neutral-700 bg-neutral-800/40 text-neutral-400'
                : 'border-zinc-300 bg-zinc-100 text-zinc-500'
            )}

            {/* Premium Section */}
            {renderSection(
              premiumRows,
              '💎 Luxe Premium — ₹450+',
              isDark
                ? 'border-blue-500/40 bg-blue-500/10 text-blue-400'
                : 'border-blue-300 bg-blue-50 text-blue-600'
            )}

            {/* VIP Section — furthest from screen */}
            {renderSection(
              vipRows,
              '⭐ VIP Recliner Suite — ₹850+',
              isDark
                ? 'border-violet-500/40 bg-violet-500/10 text-violet-400'
                : 'border-violet-300 bg-violet-50 text-violet-600'
            )}
          </div>
        </div>

        {/* Pricing Reference Card */}
        <div className={`mx-auto max-w-lg rounded-2xl border p-4 mt-10 ${
          isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            <Layers className="h-4 w-4 text-amber-500" />
            <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>Seat Category Pricing</h4>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className={`rounded-xl border p-2 ${isDark ? 'border-violet-500/25 bg-violet-500/5' : 'border-violet-200 bg-violet-50'}`}>
              <span className={`block font-bold ${isDark ? 'text-violet-400' : 'text-violet-600'}`}>VIP Recliner</span>
              <span className={`font-mono mt-1 block text-[10px] ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>₹850+</span>
            </div>
            <div className={`rounded-xl border p-2 ${isDark ? 'border-blue-500/25 bg-blue-500/5' : 'border-blue-200 bg-blue-50'}`}>
              <span className={`block font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Luxe Premium</span>
              <span className={`font-mono mt-1 block text-[10px] ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>₹450+</span>
            </div>
            <div className={`rounded-xl border p-2 ${isDark ? 'border-neutral-800 bg-neutral-900/30' : 'border-zinc-200 bg-zinc-50'}`}>
              <span className={`block font-bold ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>Regular Plush</span>
              <span className={`font-mono mt-1 block text-[10px] ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>₹250+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer CTA */}
      {selectedSeats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 z-30 w-full max-w-xl -translate-x-1/2 px-4"
        >
          <div className={`flex items-center justify-between rounded-3xl border p-4 shadow-[0_0_30px_rgba(245,158,11,0.2)] backdrop-blur-xl ${
            isDark ? 'border-amber-500/25 bg-neutral-950/90' : 'border-amber-500/40 bg-white/95'
          }`}>
            <div>
              <p className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                {selectedSeats.length} {selectedSeats.length === 1 ? 'Seat' : 'Seats'} Selected
              </p>
              <p className="font-serif text-lg font-black text-amber-500">
                ₹{totalAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <button
              onClick={() => onConfirmSeats(selectedSeats)}
              className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3 text-sm font-black text-black transition hover:scale-105 active:scale-95"
              id="seats-continue-btn"
            >
              PROCEED TO SNACKS →
            </button>
          </div>
        </motion.div>
      )}

      {/* Warning Toast */}
      {warning && (
        <div className="fixed top-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-red-500/30 bg-neutral-950 px-6 py-3 font-semibold text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.25)] flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span>{warning}</span>
        </div>
      )}
    </div>
  );
}
