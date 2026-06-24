import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, X, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

export interface FilterState {
  genres: string[];
  languages: string[];
  formats: string[];
  ageRatings: string[];
  status: string;
  minRating: number;
}

interface SidebarFilterProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  theme: 'dark' | 'light';
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const GENRE_OPTIONS = ['Action', 'Adventure', 'Animation', 'Comedy', 'Drama', 'Fantasy', 'Historical', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'];
const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Tamil', 'Telugu', 'Japanese', 'German'];
const FORMAT_OPTIONS = ['2D', '3D', 'IMAX 2D', 'IMAX 3D', '4DX', 'GOLD CLASS'];
const AGE_RATING_OPTIONS = ['U', 'UA', 'A'];

function FilterSection({
  title,
  children,
  isDark,
}: {
  title: string;
  children: React.ReactNode;
  isDark: boolean;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`border-b py-4 ${isDark ? 'border-neutral-800' : 'border-zinc-200'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between mb-2"
      >
        <span className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
          {title}
        </span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5 text-neutral-500" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-neutral-500" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MultiSelectChips({
  options,
  selected,
  onToggle,
  isDark,
}: {
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
  isDark: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {options.map((opt) => {
        const isActive = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => onToggle(opt)}
            className={`rounded-full px-3 py-1 text-[10px] font-bold transition-all border ${
              isActive
                ? 'bg-amber-500 border-amber-500 text-black'
                : isDark
                  ? 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-amber-500/40 hover:text-white'
                  : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:border-amber-500/50 hover:text-zinc-900'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export default function SidebarFilter({
  filters,
  onFiltersChange,
  theme,
  isMobileOpen,
  onCloseMobile,
}: SidebarFilterProps) {
  const isDark = theme === 'dark';

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.languages.length > 0 ||
    filters.formats.length > 0 ||
    filters.ageRatings.length > 0 ||
    filters.status !== 'all' ||
    filters.minRating > 0;

  const resetFilters = () => {
    onFiltersChange({
      genres: [],
      languages: [],
      formats: [],
      ageRatings: [],
      status: 'all',
      minRating: 0,
    });
  };

  const toggleItem = (key: 'genres' | 'languages' | 'formats' | 'ageRatings', val: string) => {
    const current = filters[key];
    const updated = current.includes(val)
      ? current.filter((v) => v !== val)
      : [...current, val];
    onFiltersChange({ ...filters, [key]: updated });
  };

  const FilterContent = (
    <div className="space-y-0">
      {/* Header */}
      <div className={`flex items-center justify-between py-4 border-b ${isDark ? 'border-neutral-800' : 'border-zinc-200'}`}>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-amber-500" />
          <span className={`font-serif text-sm font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            Filters
          </span>
          {hasActiveFilters && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[8px] font-black text-black">
              {filters.genres.length + filters.languages.length + filters.formats.length + filters.ageRatings.length + (filters.status !== 'all' ? 1 : 0) + (filters.minRating > 0 ? 1 : 0)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold text-amber-500 hover:bg-amber-500/10 transition"
              title="Reset all filters"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          {/* Close button for mobile */}
          <button
            onClick={onCloseMobile}
            className={`lg:hidden rounded-full p-1 transition ${isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Genre */}
      <FilterSection title="Genre" isDark={isDark}>
        <MultiSelectChips
          options={GENRE_OPTIONS}
          selected={filters.genres}
          onToggle={(v) => toggleItem('genres', v)}
          isDark={isDark}
        />
      </FilterSection>

      {/* Language */}
      <FilterSection title="Language" isDark={isDark}>
        <MultiSelectChips
          options={LANGUAGE_OPTIONS}
          selected={filters.languages}
          onToggle={(v) => toggleItem('languages', v)}
          isDark={isDark}
        />
      </FilterSection>

      {/* Format */}
      <FilterSection title="Format" isDark={isDark}>
        <MultiSelectChips
          options={FORMAT_OPTIONS}
          selected={filters.formats}
          onToggle={(v) => toggleItem('formats', v)}
          isDark={isDark}
        />
      </FilterSection>

      {/* Age Rating */}
      <FilterSection title="Age Rating" isDark={isDark}>
        <MultiSelectChips
          options={AGE_RATING_OPTIONS}
          selected={filters.ageRatings}
          onToggle={(v) => toggleItem('ageRatings', v)}
          isDark={isDark}
        />
      </FilterSection>

      {/* Release Status */}
      <FilterSection title="Release Status" isDark={isDark}>
        <div className="flex flex-col gap-1.5 mt-2">
          {[
            { val: 'all', label: 'All Movies' },
            { val: 'now-showing', label: 'Now Showing' },
            { val: 'coming-soon', label: 'Coming Soon' },
          ].map(({ val, label }) => (
            <button
              key={val}
              onClick={() => onFiltersChange({ ...filters, status: val })}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-left transition ${
                filters.status === val
                  ? 'bg-amber-500 text-black'
                  : isDark
                    ? 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <span className={`h-2 w-2 rounded-full flex-shrink-0 ${
                val === 'now-showing' ? 'bg-emerald-500' : val === 'coming-soon' ? 'bg-amber-500' : isDark ? 'bg-neutral-500' : 'bg-zinc-400'
              } ${filters.status === val ? 'bg-black/40' : ''}`} />
              {label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Rating Score */}
      <FilterSection title="Minimum Rating Score" isDark={isDark}>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              ⭐ {filters.minRating > 0 ? `${filters.minRating}+` : 'Any'}
            </span>
            {filters.minRating > 0 && (
              <button
                onClick={() => onFiltersChange({ ...filters, minRating: 0 })}
                className="text-[10px] font-bold text-amber-500 hover:text-amber-400"
              >
                Clear
              </button>
            )}
          </div>
          <input
            type="range"
            min={0}
            max={9.5}
            step={0.5}
            value={filters.minRating}
            onChange={(e) => onFiltersChange({ ...filters, minRating: parseFloat(e.target.value) })}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className={`flex justify-between text-[9px] font-bold ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>
            <span>0</span>
            <span>5.0</span>
            <span>9.5</span>
          </div>
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar — always visible */}
      <aside
        className={`hidden lg:block w-56 xl:w-64 flex-shrink-0 rounded-2xl border overflow-y-auto max-h-[calc(100vh-120px)] sticky top-24 px-4 ${
          isDark ? 'border-neutral-800 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
        }`}
        id="homepage-sidebar-filter"
      >
        {FilterContent}
      </aside>

      {/* Mobile drawer overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`relative w-72 h-full overflow-y-auto border-r px-4 py-2 shadow-2xl ${
                isDark ? 'border-neutral-800 bg-neutral-950' : 'border-zinc-200 bg-white'
              }`}
            >
              {FilterContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
